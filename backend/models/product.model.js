import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  stockQuantity: { type: Number, required: true, min: 0, default: 0 },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  sizes: [{ type: String, enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] }],
  colors: [{ type: String }],
  images: [{ type: String }],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// INDEXING: 
productSchema.index({ category: 1, price: 1 }); // compound index for category and price to optimize queries filtering by category and sorting by price
productSchema.index({ name: 'text', description: 'text' }); // text index on name and description for search
productSchema.index({ isActive: 1 }); // index on isActive to optimize queries filtering by active products
productSchema.index({ createdAt: -1 }); // index on createdAt for sorting by newest products

/**
 * Optional: To implement the pesimistic locking with TTL

productSchema.index(
  { lockedUntil: 1 }, 
  { 
    expireAfterSeconds: 0, // Expires exactly at the time specified in lockedUntil
    partialFilterExpression: { isLocked: true } // Only applies to locked items
  }
);

*/

export default mongoose.model('Product', productSchema);