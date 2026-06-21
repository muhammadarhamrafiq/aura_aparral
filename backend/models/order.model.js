import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true }, 
  customerEmail: { type: String, required: true }, 
  shippingDetails: {
    fullName: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    zipCode: { type: String, required: true }
  },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true } 
  }],
  totalAmount: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], 
    default: 'Pending' 
  }
}, { timestamps: true });

// INDEXING: 
orderSchema.index({ customerEmail: 1, orderNumber: 1 }); // Querying orders by customer email and order number
orderSchema.index({ status: 1, createdAt: -1 }); // Querying orders by status and sorting by creation date

export default mongoose.model('Order', orderSchema);