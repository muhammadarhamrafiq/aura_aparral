import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import Admin from './models/admin.model.js';
import Category from './models/category.model.js';
import Product from './models/product.model.js';
import connectDB from './config/db.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Admin.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});

    // 1. Create Admin
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await Admin.create({
      name: 'Super Admin',
      email: 'admin@aura.com',
      password: hashedPassword
    });

    // 2. Create Categories
    const mens = await Category.create({ name: 'Men', slug: 'men', description: 'Mens clothing' });
    const womens = await Category.create({ name: 'Women', slug: 'women', description: 'Womens clothing' });

    // 3. Create Products
    await Product.insertMany([
      {
        name: 'Classic Cotton T-Shirt',
        description: 'A comfortable everyday t-shirt.',
        price: 25.00,
        stockQuantity: 50, // Plenty of stock
        category: mens._id,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'White', 'Navy']
      },
      {
        name: 'Limited Edition Denim Jacket',
        description: 'Rare jacket, only 2 left in stock! (Great for testing concurrency)',
        price: 120.00,
        stockQuantity: 2, // Low stock for concurrency testing
        category: womens._id,
        sizes: ['M', 'L'],
        colors: ['Blue']
      }
    ]);

    console.log('Database seeded successfully!');
    console.log('Admin Email: admin@aura.com | Password: admin123');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();