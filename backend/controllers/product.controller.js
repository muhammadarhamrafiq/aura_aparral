import Product from '../models/product.model.js';
import Category from '../models/category.model.js';

// --- PUBLIC ROUTES ---

// @route   GET /api/products
export const getProducts = async (req, res) => {
  try {
    const queryObj = { isActive: true };
    
    if (req.query.search && req.query.search.trim() !== '') {
      queryObj.$text = { $search: req.query.search };
    }
    if (req.query.category && req.query.category.trim() !== '') {
      queryObj.category = req.query.category;
    }
    if (req.query.minPrice || req.query.maxPrice) {
      queryObj.price = {};
      if (req.query.minPrice) queryObj.price.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) queryObj.price.$lte = parseFloat(req.query.maxPrice);
    }

    const sortQuery = req.query.sort || '-createdAt';
    const limit = req.query.limit ? parseInt(req.query.limit) : 12;
    const page = req.query.page ? parseInt(req.query.page) : 1;
    const skip = (page - 1) * limit;

    const products = await Product.find(queryObj)
      .populate('category', 'name')
      .sort(sortQuery)
      .skip(skip)
      .limit(limit);

    const total = await Product.countDocuments(queryObj);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error("❌ PRODUCT CONTROLLER ERROR:", error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   GET /api/products/categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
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

// --- ADMIN ROUTES ---

// @route   POST /api/products
export const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   POST /api/products/categories
export const createCategory = async (req, res) => {
  try {
    const category = new Category(req.body);
    const createdCategory = await category.save();
    res.status(201).json(createdCategory);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   PUT /api/products/:id
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    product.name = req.body.name || product.name;
    product.description = req.body.description || product.description;
    product.price = req.body.price !== undefined ? parseFloat(req.body.price) : product.price;
    product.stockQuantity = req.body.stockQuantity !== undefined ? parseInt(req.body.stockQuantity) : product.stockQuantity;
    product.category = req.body.category || product.category;
    
    if (req.body.sizes) {
      product.sizes = typeof req.body.sizes === 'string' 
        ? req.body.sizes.split(',').map(s => s.trim()).filter(s => s) 
        : req.body.sizes;
    }

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Soft Delete
    product.isActive = false; 
    await product.save();

    res.json({ message: 'Product removed from store successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   PUT /api/products/categories/:id
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });

    category.name = req.body.name || category.name;
    category.slug = req.body.slug || category.slug;
    category.description = req.body.description || category.description;

    const updatedCategory = await category.save();
    res.json(updatedCategory);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @route   DELETE /api/products/categories/:id
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });

    const productsInCategory = await Product.countDocuments({ category: req.params.id });
    if (productsInCategory > 0) {
      return res.status(400).json({ 
        message: `Cannot delete category. It is currently assigned to ${productsInCategory} product(s).` 
      });
    }

    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Category removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};