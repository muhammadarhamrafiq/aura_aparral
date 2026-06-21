import express from 'express';
import { placeOrder, trackOrder, getAllOrders, updateOrderStatus } from '../controllers/orders.controller.js';
import { adminAuth } from '../middlewares/auth.middleware.js';
const router = express.Router();

// Public (Guest)
router.post('/', placeOrder);
router.get('/track', trackOrder);

// Admin Protected
router.get('/', adminAuth, getAllOrders);
router.put('/:id/status', adminAuth, updateOrderStatus);

export default router;