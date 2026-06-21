import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true }, 
  description: { type: String }
}, { timestamps: true });

// INDEXING
categorySchema.index({ name: 'text', description: 'text' }); // text index on name and description for search

export default mongoose.model('Category', categorySchema);