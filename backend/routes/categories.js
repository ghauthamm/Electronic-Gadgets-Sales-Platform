const express = require('express');
const { Category, Product } = require('../models');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/categories
// @desc    Get all categories
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { includeInactive = false } = req.query;
    
    const query = includeInactive === 'true' ? {} : { isActive: true };
    
    const categories = await Category.find(query)
      .populate('parent', 'name slug')
      .populate('children', 'name slug')
      .sort({ sortOrder: 1, name: 1 });

    res.json({ categories });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message 
    });
  }
});

// @route   GET /api/categories/tree
// @desc    Get categories in tree structure
// @access  Public
router.get('/tree', async (req, res) => {
  try {
    // Get all parent categories (no parent)
    const parentCategories = await Category.find({ 
      parent: null, 
      isActive: true 
    })
    .populate({
      path: 'children',
      match: { isActive: true },
      select: 'name slug description productCount sortOrder'
    })
    .sort({ sortOrder: 1, name: 1 });

    res.json({ categories: parentCategories });
  } catch (error) {
    console.error('Get category tree error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message 
    });
  }
});

// @route   GET /api/categories/:slug
// @desc    Get single category by slug
// @access  Public
router.get('/:slug', async (req, res) => {
  try {
    // Check if it's an ObjectId (for admin API)
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.params.slug);
    
    let category;
    if (isObjectId) {
      // Admin API - fetch by ID
      category = await Category.findById(req.params.slug)
        .populate('parent', 'name slug')
        .populate('children', 'name slug');
    } else {
      // Public API - fetch by slug
      category = await Category.findOne({ 
        slug: req.params.slug,
        isActive: true 
      })
      .populate('parent', 'name slug')
      .populate('children', 'name slug');
    }

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Get products in this category (only for public API)
    let products = [];
    if (!isObjectId) {
      products = await Product.find({ 
        category: category._id,
        isActive: true 
      })
      .select('name price images ratings stock')
      .limit(12);
    }

    res.json({ 
      category,
      products 
    });
  } catch (error) {
    console.error('Get category error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message 
    });
  }
});

// @route   POST /api/categories
// @desc    Create category (Admin only)
// @access  Private/Admin
router.post('/', auth, adminAuth, async (req, res) => {
  try {
    const categoryData = { ...req.body };
    
    // Check if category with same name exists
    const existingCategory = await Category.findOne({ 
      name: categoryData.name 
    });
    
    if (existingCategory) {
      return res.status(400).json({ 
        message: 'Category with this name already exists' 
      });
    }

    const category = new Category(categoryData);
    await category.save();

    // If this is a child category, add it to parent's children array
    if (category.parent) {
      await Category.findByIdAndUpdate(
        category.parent,
        { $push: { children: category._id } }
      );
    }

    await category.populate('parent', 'name slug');

    res.status(201).json({
      message: 'Category created successfully',
      category
    });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message 
    });
  }
});

// @route   PUT /api/categories/:id
// @desc    Update category (Admin only)
// @access  Private/Admin
router.put('/:id', auth, adminAuth, async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    const updateData = { ...req.body };
    
    // If name is being changed, check for duplicates
    if (updateData.name && updateData.name !== category.name) {
      const existingCategory = await Category.findOne({ 
        name: updateData.name,
        _id: { $ne: category._id }
      });
      
      if (existingCategory) {
        return res.status(400).json({ 
          message: 'Category with this name already exists' 
        });
      }
    }

    // Handle parent change
    if (updateData.parent !== undefined) {
      // Remove from old parent
      if (category.parent) {
        await Category.findByIdAndUpdate(
          category.parent,
          { $pull: { children: category._id } }
        );
      }
      
      // Add to new parent
      if (updateData.parent) {
        await Category.findByIdAndUpdate(
          updateData.parent,
          { $push: { children: category._id } }
        );
      }
    }

    Object.assign(category, updateData);
    await category.save();

    await category.populate('parent', 'name slug');

    res.json({
      message: 'Category updated successfully',
      category
    });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message 
    });
  }
});

// @route   DELETE /api/categories/:id
// @desc    Delete category (Admin only)
// @access  Private/Admin
router.delete('/:id', auth, adminAuth, async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Check if category has products
    const productCount = await Product.countDocuments({ category: category._id });
    if (productCount > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete category with products. Move products first.' 
      });
    }

    // Check if category has children
    if (category.children && category.children.length > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete category with subcategories. Delete subcategories first.' 
      });
    }

    // Remove from parent's children array
    if (category.parent) {
      await Category.findByIdAndUpdate(
        category.parent,
        { $pull: { children: category._id } }
      );
    }

    await Category.findByIdAndDelete(req.params.id);

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message 
    });
  }
});

// @route   PUT /api/categories/:id/toggle-status
// @desc    Toggle category active status (Admin only)
// @access  Private/Admin
router.put('/:id/toggle-status', auth, adminAuth, async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    category.isActive = !category.isActive;
    await category.save();

    res.json({
      message: `Category ${category.isActive ? 'activated' : 'deactivated'} successfully`,
      category
    });
  } catch (error) {
    console.error('Toggle category status error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message 
    });
  }
});

module.exports = router;