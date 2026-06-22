import express from 'express';
import { getProducts, getCategories, createProduct, createCategory, getProductById } from '../controllers/product.controller.js';
import { adminAuth } from '../middlewares/auth.middleware.js';
const router = express.Router();

// Public
router.get('/', getProducts);
router.get('/:id', getProductById);
router.get('/categories', getCategories);

// Admin Protected
router.post('/', adminAuth, createProduct);
router.post('/categories', adminAuth, createCategory);

export default router;