import Order from '../models/order.model.js';
import Product from '../models/product.model.js';
import mongoose from 'mongoose';

// @desc    Place a new order (Guest Checkout)
// @route   POST /api/orders
export const placeOrder = async (req, res) => {
  const { items, customerEmail, shippingDetails } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  // Start a MongoDB session for transaction management
  const session = await mongoose.startSession();

  try {
    let totalAmount = 0;
    const orderItems = [];

    // 1. Validate stock and calculate total BEFORE creating the order
    for (const item of items) {

      const product = await Product.findById(item.product);

      if (!product || !product.isActive) {
        return res.status(400).json({ message: `Product ${item.product} not found or inactive.` });
      }

      if (product.stockQuantity < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}.` });
      }

      totalAmount += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price
      });

    }

    // 2. CONCURRENCY CONTROL: Atomic Deduction
    for (const item of orderItems) {
      
      // CONDITION: Only update if product ID matches AND stockQuantity >= requested quantity
      const updateResult = await Product.findOneAndUpdate(
        { _id: item.product, stockQuantity: { $gte: item.quantity } }, 
        { $inc: { stockQuantity: -item.quantity } }, 
        { new: true, session } 
      );

      // If updateResult is null, it means the condition failed.
      if (!updateResult) {
        return res.status(409).json({ 
          message: `Concurrency conflict: Stock for product ${item.product} was just updated by another user. Please refresh and try again.` 
        });
      }
    }

    // 3. Generate Order Number and Save Order
    const orderNumber = `AURA-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    const newOrder = new Order({
      orderNumber,
      customerEmail,
      shippingDetails,
      items: orderItems,
      totalAmount
    });

    await newOrder.save({ session });

    res.status(201).json({ 
      message: 'Order placed successfully!', 
      orderNumber,
      order: newOrder 
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error during checkout', error: error.message });
  } finally {
    session.endSession();
  }
};

// @desc    Track order by Email and Order Number (Guest)
// @route   GET /api/orders/track
export const trackOrder = async (req, res) => {
  const { email, orderNumber } = req.query;
  
  const order = await Order.findOne({ customerEmail: email, orderNumber: orderNumber });
  
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found. Check your email and order number.' });
  }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
export const getAllOrders = async (req, res) => {
  // Uses the index { status: 1, createdAt: -1 }
  const orders = await Order.find({}).sort({ createdAt: -1 });
  res.json(orders);
};

// @desc    Update order status (Admin)
// @route   PUT /api/orders/:id/status
export const updateOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {

    order.status = req.body.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
    
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};