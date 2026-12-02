const express = require('express');
const mongoose = require('mongoose');
const Guide = require('../models/Guide');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { validateGuide } = require('./guideValidation');


// Public: published guides for Learn, the Guide page and Emergency Mode.
const publicRouter = express.Router();

publicRouter.get('/', async (req, res) => {
  const filter = { published: true };
  if (req.query.category) filter.category = req.query.category;
  const guides = await Guide.find(filter).sort({ category: 1, title: 1 });
  res.json({ guides });
});

publicRouter.get('/:slug', async (req, res) => {
  const guide = await Guide.findOne({ slug: req.params.slug.toLowerCase(), published: true });
  if (!guide) return res.status(404).json({ error: 'Guide not found' });
  res.json({ guide });
});

// Admin: manage all guides, including drafts. No delete: unpublish instead.
const adminRouter = express.Router();
adminRouter.use(requireAuth, requireAdmin);

adminRouter.get('/', async (req, res) => {
  const guides = await Guide.find().sort({ category: 1, title: 1 });
  res.json({ guides });
});

adminRouter.get('/:id', async (req, res) => {
  const guide = mongoose.isValidObjectId(req.params.id) ? await Guide.findById(req.params.id) : null;
  if (!guide) return res.status(404).json({ error: 'Guide not found' });
  res.json({ guide });
});

const EDITABLE = [
  'title', 'slug', 'category', 'pickerLabel', 'summary',
  'note', 'icon', 'sections', 'emergencySteps', 'sources', 'published',
];

function pick(body) {
  const out = {};
  for (const key of EDITABLE) if (body[key] !== undefined) out[key] = body[key];
  return out;
}

function guideFieldErrors({ title, slug, category, pickerLabel }, partial) {
  const fields = {};
  if (!partial || title !== undefined) {
    if (!String(title ?? '').trim()) fields.title = 'Enter a title';
  }
  if (!partial || slug !== undefined) {
    if (!String(slug ?? '').trim()) fields.slug = 'Enter a slug';
  }
  if (!partial || category !== undefined) {
    if (!['natural', 'medical'].includes(category)) fields.category = 'Choose a category';
  }
  if (!partial || pickerLabel !== undefined) {
    if (!String(pickerLabel ?? '').trim()) fields.pickerLabel = 'Enter a picker label';
  }
  return Object.keys(fields).length ? fields : null;
}

function duplicateSlug(err, res) {
  if (err.code === 11000) {
    res.status(400).json({ error: 'That slug is already taken', fields: { slug: 'Already in use' } });
    return true;
  }
  return false;
}

adminRouter.post('/', async (req, res) => {
  const body = req.body ?? {};
  const fields = guideFieldErrors(body, false);

  if (fields) {
    return res.status(400).json({
      error: 'Please check the highlighted fields',
      fields
    });
  }

  const candidate = {
    published: false,
    sections: [],
    emergencySteps: [],
    sources: [],
    ...pick(body),
  };

  const validationError = validateGuide(candidate);

  if (validationError) {
    return res.status(400).json({
      error: validationError
    });
  }

  try {
    const guide = await Guide.create(candidate);
    res.status(201).json({ guide });
  } catch (err) {
    if (!duplicateSlug(err, res)) throw err;
  }
});

adminRouter.put('/:id', async (req, res) => {
  const body = req.body ?? {};
  const fields = guideFieldErrors(body, true);

  if (fields) {
    return res.status(400).json({
      error: 'Please check the highlighted fields',
      fields
    });
  }

  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({
      error: 'Guide not found'
    });
  }

  try {
    const guide = await Guide.findById(req.params.id);

    if (!guide) {
      return res.status(404).json({
        error: 'Guide not found'
      });
    }

    const changes = pick(body);

    const candidate = {
      ...guide.toObject(),
      ...changes,
    };

    const validationError = validateGuide(candidate);

    if (validationError) {
      return res.status(400).json({
        error: validationError
      });
    }

    guide.set(changes);
    await guide.save();

    res.json({ guide });
  } catch (err) {
    if (!duplicateSlug(err, res)) throw err;
  }
});

adminRouter.patch('/:id/publish', async (req, res) => {
  const published = req.body?.published;

  if (typeof published !== 'boolean') {
    return res.status(400).json({
      error: 'Published must be true or false.'
    });
  }

  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({
      error: 'Guide not found'
    });
  }

  const guide = await Guide.findById(req.params.id);

  if (!guide) {
    return res.status(404).json({
      error: 'Guide not found'
    });
  }

  if (published) {
    const candidate = {
      ...guide.toObject(),
      published: true,
    };

    const validationError = validateGuide(candidate);

    if (validationError) {
      return res.status(400).json({
        error: validationError
      });
    }
  }

  guide.published = published;
  await guide.save();

  res.json({ guide });
});

module.exports = { publicRouter, adminRouter };
