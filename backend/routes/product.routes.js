import express from 'express';
import { 
    getProducts,
    getCategories,
    createProduct,
    createCategory,
    getProductById,
    deleteCategory,
    deleteProduct,
    updateCategory,
    updateProduct
} from '../controllers/product.controller.js';
import { adminAuth } from '../middlewares/auth.middleware.js';
const router = express.Router();

// Public
router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:id', getProductById);

// Admin Protected
router.post('/', adminAuth, createProduct);
router.put('/:id', adminAuth, updateProduct);
router.delete('/:id', adminAuth, deleteProduct);

router.post('/categories', adminAuth, createCategory);
router.put('/categories/:id', adminAuth, updateCategory);
router.delete('/categories/:id', adminAuth, deleteCategory);

export default router;