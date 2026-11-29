// Loads seed/guides.json into the Guide collection (published).
// Updates a guide if its slug already exists, so it is safe to run again.
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Guide = require('../models/Guide');
const guides = require('./guides.json');

async function run() {
  await connectDB();
  let added = 0;
  let updated = 0;
  for (const guide of guides) {
    if (await Guide.exists({ slug: guide.slug })) {
      await Guide.findOneAndUpdate({ slug: guide.slug }, guide, { runValidators: true });
      updated += 1;
    } else {
      await Guide.create(guide);
      added += 1;
    }
  }
  console.log(`Guides: ${added} added, ${updated} updated`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
