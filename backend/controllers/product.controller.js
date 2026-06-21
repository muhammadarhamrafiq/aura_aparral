import Product from '../models/product.model.js';
import Category from '../models/category.model.js';

// --- PUBLIC ROUTES ---
// @route   GET /api/products
export const getProducts = async (req, res) => {
  // Uses the text index if 'search' query is present
  const searchQuery = req.query.search ? { $text: { $search: req.query.search } } : {};
  const products = await Product.find({ ...searchQuery, isActive: true }).populate('category', 'name');
  res.json(products);
};

// @route   GET /api/categories
export const getCategories = async (req, res) => {
  const categories = await Category.find({});
  res.json(categories);
};

// --- ADMIN ROUTES ---
// @route   POST /api/products
export const createProduct = async (req, res) => {
  const product = new Product(req.body);
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

// @route   POST /api/categories
export const createCategory = async (req, res) => {
  const category = new Category(req.body);
  const createdCategory = await category.save();
  res.status(201).json(createdCategory);
};