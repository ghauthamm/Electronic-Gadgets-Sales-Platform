const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const { User, Category } = require('../models');

dotenv.config();

const createDefaults = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/electronics-store');
    console.log('Connected to MongoDB');

    // Create default admin user
    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const adminUser = new User({
        name: 'Admin',
        email: process.env.ADMIN_EMAIL || 'admin@electronics.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
        role: 'admin',
        isActive: true
      });

      await adminUser.save();
      console.log('✅ Default admin user created');
      console.log(`Email: ${adminUser.email}`);
      console.log(`Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
    } else {
      console.log('Admin user already exists');
    }

    // Create default categories
    const defaultCategories = [
      {
        name: 'Smartphones',
        description: 'Latest smartphones and mobile devices',
        sortOrder: 1
      },
      {
        name: 'Laptops',
        description: 'Laptops and notebooks for work and gaming',
        sortOrder: 2
      },
      {
        name: 'Tablets',
        description: 'Tablets and iPads for productivity and entertainment',
        sortOrder: 3
      },
      {
        name: 'Headphones',
        description: 'Headphones, earphones, and audio accessories',
        sortOrder: 4
      },
      {
        name: 'Smart Watches',
        description: 'Smartwatches and fitness trackers',
        sortOrder: 5
      },
      {
        name: 'Gaming',
        description: 'Gaming consoles, accessories, and peripherals',
        sortOrder: 6
      },
      {
        name: 'Accessories',
        description: 'Phone cases, chargers, and other accessories',
        sortOrder: 7
      }
    ];

    for (const categoryData of defaultCategories) {
      const categoryExists = await Category.findOne({ name: categoryData.name });
      if (!categoryExists) {
        const category = new Category(categoryData);
        await category.save();
        console.log(`✅ Created category: ${category.name}`);
      }
    }

    console.log('✅ Default data setup completed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating defaults:', error);
    process.exit(1);
  }
};

createDefaults();