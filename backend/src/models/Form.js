const mongoose = require('mongoose');
const { nanoid } = require('nanoid');

const fieldSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    default: () => nanoid()
  },
  label: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['text', 'number', 'select', 'multiselect']
  },
  required: {
    type: Boolean,
    default: false
  },
  options: [{
    type: String
  }]
});

const formSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    default: () => nanoid(10)
  },
  shareableLink: {
    type: String,
    required: true
  },
  fields: [fieldSchema],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

formSchema.index({ slug: 1 });

module.exports = mongoose.model('Form', formSchema);
