const mongoose = require('mongoose');

// One model for both guide formats. Each guide defines its own ordered sections
// (free-form `key` + display `title`); the Guide page builds its jump bar from
// them, and keys like `doNot` / `whatNotToDo` / `mistakes` render as amber "Don't"
// lists. `category` (natural | medical) only drives grouping and icon tint.
// No delete anywhere in the app: unpublish instead.

const sectionSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    items: { type: [String], default: [] },
  },
  { _id: false }
);

// Short version used by Emergency Mode. An instruction's Next goes to the row
// below it. A question's yes/no is the index of the next step, or null = end.
const stepSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['instruction', 'question'], required: true },
    text: { type: String, required: true, trim: true },
    image: { type: String, default: '' },
    yes: { type: Number, default: null },
    no: { type: Number, default: null },
  },
  { _id: false }
);

const sourceSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const guideSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, enum: ['natural', 'medical'], required: true },
    pickerLabel: { type: String, required: true, trim: true },
    summary: { type: String, default: '' },
    note: { type: String, default: '' },
    icon: { type: String, default: '' },
    sections: { type: [sectionSchema], default: [] },
    emergencySteps: { type: [stepSchema], default: [] },
    sources: { type: [sourceSchema], default: [] },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Guide', guideSchema);
