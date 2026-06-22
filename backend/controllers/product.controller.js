import Product from '../models/product.model.js';
import Category from '../models/category.model.js';

// --- PUBLIC ROUTES ---
// @route   GET /api/products
export const getProducts = async (req, res) => {
  try {
    // Build query object
    const queryObj = { isActive: true };
    
    // 1. Text Search (uses text index)
    if (req.query.search) {
      queryObj.$text = { $search: req.query.search };
    }
    
    // 2. Category Filter (uses compound index)
    if (req.query.category) {
      queryObj.category = req.query.category;
    }
    
    // 3. Price Range Filter
    if (req.query.minPrice || req.query.maxPrice) {
      queryObj.price = {};
      if (req.query.minPrice) queryObj.price.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) queryObj.price.$lte = parseFloat(req.query.maxPrice);
    }

    // 4. Build Sort Query
    const sortQuery = req.query.sort || '-createdAt';

    // 5. Pagination & Limit (for featured products)
    const limit = req.query.limit ? parseInt(req.query.limit) : 20;
    const page = req.query.page ? parseInt(req.query.page) : 1;
    const skip = (page - 1) * limit;

    // 6. Execute Query with Indexes
    const products = await Product.find(queryObj)
      .populate('category', 'name')
      .sort(sortQuery)
      .skip(skip)
      .limit(limit);

    // 7. Get total count for pagination
    const total = await Product.countDocuments(queryObj);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   GET /api/products/:id
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name');
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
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