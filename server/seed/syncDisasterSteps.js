const fs = require('node:fs');
const path = require('node:path');
const { isDeepStrictEqual } = require('node:util');
const { validateEmergencySteps, validateGuide } = require('../routes/guideValidation');
const guides = require('./guides.json');
const learnCorrections = require('./learnSafetyCorrections.json');

const disasterImages = { earthquake: 17, fire: 10, 'heavy-rainfall': 9, heatwave: 6 };
const medicalImages = { 'severe-bleeding': 4, burns: 7, choking: 5, 'choking-baby': 4, fainting: 5 };
const scopes = {
  disaster: disasterImages,
  medical: medicalImages,
  all: { ...disasterImages, ...medicalImages },
};
const imagePrefix = '/images/emergency/';
const imageDir = path.resolve(__dirname, '../../client/public/images/emergency');
const imagePath = /^\/images\/emergency\/[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/;

function validatedGuides(scope) {
  const usedImages = new Set();
  const filenames = fs.readdirSync(imageDir);
  const selected = Object.entries(scopes[scope]).map(([slug, count]) => {
    const category = Object.hasOwn(disasterImages, slug) ? 'natural' : 'medical';
    const matches = guides.filter(guide => guide.slug === slug);
    if (matches.length !== 1 || matches[0].category !== category) {
      throw new Error(`Expected one ${category} guide with slug "${slug}".`);
    }
    const [guide] = matches;
    const error = validateGuide(guide) || validateEmergencySteps(guide.emergencySteps, true);
    if (error) throw new Error(`${slug}: ${error}`);

    for (const { section, index, before, after } of learnCorrections[slug] ?? []) {
      const items = guide.sections.find(entry => entry.key === section)?.items;
      if (typeof before !== 'string' || !before || before === after || typeof after !== 'string' ||
          items?.[index] !== after || items.includes(before) || items.filter(item => item === after).length !== 1) {
        throw new Error(`${slug}: Learn correction ${section}.items[${index}] does not match the seed.`);
      }
    }

    const images = new Set();
    for (const step of guide.emergencySteps) {
      if (step.image === '') continue;
      if (typeof step.image !== 'string' || !imagePath.test(step.image)) {
        throw new Error(`${slug}: invalid illustration path.`);
      }
      const filename = step.image.slice(imagePrefix.length);
      if (!filenames.includes(filename) || !fs.statSync(path.join(imageDir, filename)).isFile()) {
        throw new Error(`${slug}: missing ${filename}.`);
      }
      images.add(filename);
    }
    if (images.size !== count) throw new Error(`${slug}: expected ${count} unique illustrations.`);
    for (const filename of images) usedImages.add(filename);
    console.log(`${slug}: ${guide.emergencySteps.length} steps, ${images.size} illustrations`);
    return guide;
  });

  const assets = filenames.filter(filename => /\.webp$/i.test(filename));
  if (scope === 'all' && (
    guides.length !== selected.length ||
    assets.length !== usedImages.size ||
    assets.some(filename => !usedImages.has(filename))
  )) {
    throw new Error('The WebP directory and guide illustration mappings differ.');
  }
  return selected;
}

function databaseTarget(uri) {
  if (!uri) return 'unconfigured';
  return /^mongodb:\/\/(?:[^/@]+@)?(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?\//i.test(uri)
    ? 'loopback MongoDB'
    : 'remote or unidentified MongoDB';
}

function stepValues(step) {
  if (!step) return null;
  const { type, text, image = '', yes = null, no = null } = step;
  return { type, text, image, yes, no };
}

function guidePlan(seed, live) {
  const updates = {};
  const messages = [];
  const conflicts = [];
  const steps = Array.isArray(live.emergencySteps) ? live.emergencySteps : [];
  const changes = Array.from({ length: Math.max(steps.length, seed.emergencySteps.length) }, (_, index) => index)
    .filter(index => !isDeepStrictEqual(stepValues(steps[index]), stepValues(seed.emergencySteps[index])));
  if (changes.length > 0 || !Array.isArray(live.emergencySteps)) {
    updates.emergencySteps = seed.emergencySteps;
    messages.push(`emergencySteps: replace array (${steps.length} → ${seed.emergencySteps.length}). Changed zero-based indices: ${changes.join(', ')}.`);
  } else {
    messages.push('emergencySteps: already current.');
  }

  const sections = Array.isArray(live.sections) ? live.sections : [];
  const revised = sections.map(section => ({
    ...section,
    items: Array.isArray(section?.items) ? [...section.items] : section?.items,
  }));
  for (const { section, index, before, after } of learnCorrections[seed.slug] ?? []) {
    const label = `${section}.items[${index}]`;
    const matchingSections = sections.map((entry, position) => entry?.key === section ? position : -1)
      .filter(position => position >= 0);
    const [position] = matchingSections;
    const items = sections[position]?.items;
    if (matchingSections.length !== 1 || !Array.isArray(items)) {
      conflicts.push(`${label}: missing or ambiguous Learn section.`);
      continue;
    }
    const matches = items.map((item, itemIndex) => item === before || item === after ? itemIndex : -1)
      .filter(itemIndex => itemIndex >= 0);
    if (matches.length !== 1) {
      conflicts.push(`${label}: expected one original or corrected item; found ${matches.length}.`);
      continue;
    }
    const [itemIndex] = matches;
    const field = `sections.${position}.items.${itemIndex}`;
    if (items[itemIndex] === after) {
      messages.push(`${label} (${field}): already current.`);
    } else {
      updates[field] = after;
      revised[position].items[itemIndex] = after;
      messages.push(`${label} (${field}): replace original text with safety correction.`);
    }
  }

  const candidate = { ...live, sections: revised, emergencySteps: seed.emergencySteps };
  if (validateGuide(candidate)) {
    conflicts.push('The proposed guide fails validation with its existing metadata and publication status.');
  }
  return { updates, messages, conflicts };
}

async function previewPlan(collection, selected, session) {
  const filter = { $or: selected.map(({ slug, category }) => ({ slug, category })) };
  const existing = await collection.find(filter, { session }).toArray();
  const entries = selected.map(seed => {
    const matches = existing.filter(doc => doc.slug === seed.slug && doc.category === seed.category);
    if (matches.length !== 1) {
      return { slug: seed.slug, messages: [], conflicts: [`Expected one existing guide; found ${matches.length}.`] };
    }
    const [live] = matches;
    return {
      slug: seed.slug,
      filter: { _id: live._id, slug: live.slug, category: live.category },
      ...guidePlan(seed, live),
    };
  });
  return {
    entries,
    matched: entries.filter(entry => entry.filter).length,
    blocked: entries.some(entry => entry.conflicts.length > 0),
  };
}

function printPlan(plan) {
  for (const { slug, messages, conflicts } of plan.entries) {
    console.log(`${slug}:`);
    for (const message of messages) console.log(`  ${message}`);
    for (const conflict of conflicts) console.error(`  Conflict: ${conflict}`);
  }
}

async function applyPlan(collection, selected, session) {
  return session.withTransaction(async () => {
    const plan = await previewPlan(collection, selected, session);
    let modified = 0;
    if (!plan.blocked) {
      for (const { filter, updates } of plan.entries) {
        if (Object.keys(updates).length === 0) continue;
        const result = await collection.updateOne(filter, { $set: updates }, { session, upsert: false });
        if (result.matchedCount !== 1 || result.modifiedCount !== 1) {
          throw new Error('Guide changed during synchronization.');
        }
        modified += result.modifiedCount;
      }
    }
    return { ...plan, modified };
  }, { readConcern: { level: 'snapshot' }, writeConcern: { w: 'majority' } });
}

async function run() {
  const args = process.argv.slice(2);
  const scope = args[0]?.startsWith('--scope=') ? args.shift().slice('--scope='.length) : 'disaster';
  const mode = args[0] ?? '--dry-run';
  if (!Object.hasOwn(scopes, scope) || args.length > 1 || !['--dry-run', '--preview', '--apply'].includes(mode)) {
    throw new Error('Usage: choose scope disaster, medical or all and mode --dry-run, --preview or --apply.');
  }
  const selected = validatedGuides(scope);
  require('dotenv').config({ path: path.resolve(__dirname, '../.env'), quiet: true });
  const uri = process.env.MONGO_URI;
  console.log(`Database target: ${databaseTarget(uri)}.`);
  if (mode === '--dry-run') {
    console.log(`Dry run: validated ${selected.length} guides. No database connection or writes.`);
    return;
  }
  if (!uri) throw new Error('Configure MONGO_URI before connecting.');

  const mongoose = require('mongoose');
  const Guide = require('../models/Guide');
  let session;
  try {
    await mongoose.connect(uri, { autoCreate: false, autoIndex: false, serverSelectionTimeoutMS: 5000 });
    console.log(`Database name: ${JSON.stringify(mongoose.connection.name)}.`);
    const collection = mongoose.connection.db.collection(Guide.collection.name);
    if (mode === '--preview') {
      const plan = await previewPlan(collection, selected);
      printPlan(plan);
      const wouldChange = plan.entries.filter(entry => entry.updates && Object.keys(entry.updates).length > 0).length;
      console.log(`Read-only preview: matched ${plan.matched}/${selected.length}; ${wouldChange} with planned changes.`);
      if (plan.blocked) {
        console.error('Apply would stop for this scope due to conflicts.');
        process.exitCode = 1;
      }
      return;
    }

    session = await mongoose.startSession();
    const plan = await applyPlan(collection, selected, session);
    printPlan(plan);
    console.log(`Guide sync: matched ${plan.matched}/${selected.length}, modified ${plan.modified}.`);
    if (plan.blocked) {
      console.error('Apply stopped before writing. Resolve the conflicts and preview again.');
      process.exitCode = 1;
    }
  } catch (error) {
    if (mode === '--apply' && error.code === 20) {
      console.error('Apply requires MongoDB transaction support (replica set or sharded cluster). Preview is still available.');
    } else if (mode === '--apply') {
      console.error('Transactional apply failed or its commit was not confirmed. Run preview again to check the database state.');
    } else {
      console.error('Database preview failed. Check the connection and read permissions.');
    }
    process.exitCode = 1;
  } finally {
    try {
      try {
        await session?.endSession();
      } finally {
        await mongoose.disconnect();
      }
    } catch {
      console.error('Could not cleanly close the database connection.');
      process.exitCode = 1;
    }
  }
}

if (require.main === module) {
  run().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { previewPlan, applyPlan };
