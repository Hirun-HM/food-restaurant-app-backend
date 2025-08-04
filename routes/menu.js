const express = require('express');
const router = express.Router();


const menuItems = [
  {
    id: '1',
    name: 'Chicken Kottu',
    description: 'A popular Sri Lankan stir-fried dish made with chopped roti, vegetables, and tender chicken pieces',
    price: 850,
    category: 'noodles',
    image: '/images/food/chicken-kottu.jpg',
    ingredients: ['Roti', 'Chicken', 'Vegetables', 'Egg', 'Spices'],
    allergens: ['Gluten', 'Eggs'],
    isVegetarian: false,
    isVegan: false,
    spicyLevel: 2,
    preparationTime: 15,
    available: true,
  },
  {
    id: '2',
    name: 'Fish Ambul Thiyal',
    description: 'Traditional sour fish curry cooked with goraka (garcinia) and spices',
    price: 1200,
    category: 'seafood',
    image: '/images/food/fish-ambul-thiyal.jpg',
    ingredients: ['Fish', 'Goraka', 'Onions', 'Curry leaves', 'Spices'],
    allergens: ['Fish'],
    isVegetarian: false,
    isVegan: false,
    spicyLevel: 2,
    preparationTime: 25,
    available: true,
  },
  
];

const categories = [
  { id: 'appetizers', name: 'Appetizers', description: 'Start your meal with our delicious appetizers' },
  { id: 'rice-curry', name: 'Rice & Curry', description: 'Traditional Sri Lankan rice and curry combinations' },
  { id: 'noodles', name: 'Noodles', description: 'Flavorful noodle dishes with various preparations' },
  { id: 'seafood', name: 'Seafood', description: 'Fresh seafood prepared with authentic spices' },
  { id: 'desserts', name: 'Desserts', description: 'Sweet treats to end your meal perfectly' },
  { id: 'beverages', name: 'Beverages', description: 'Refreshing drinks and traditional beverages' },
];

// GET /api/menu - Get all menu items
router.get('/', (req, res) => {
  try {
    const { category, search, vegetarian, spicyLevel } = req.query;
    
    let filteredItems = menuItems;
    
    // Filter by category
    if (category && category !== 'all') {
      filteredItems = filteredItems.filter(item => item.category === category);
    }
    
    // Filter by search term
    if (search) {
      const searchTerm = search.toLowerCase();
      filteredItems = filteredItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.ingredients.some(ingredient => ingredient.toLowerCase().includes(searchTerm))
      );
    }
    
    // Filter by vegetarian
    if (vegetarian === 'true') {
      filteredItems = filteredItems.filter(item => item.isVegetarian);
    }
    
    // Filter by spicy level
    if (spicyLevel && spicyLevel !== 'all') {
      filteredItems = filteredItems.filter(item => item.spicyLevel.toString() === spicyLevel);
    }
    
    res.json({
      success: true,
      data: filteredItems,
      total: filteredItems.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch menu items'
    });
  }
});

// GET /api/menu/categories - Get all categories
router.get('/categories', (req, res) => {
  try {
    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch categories'
    });
  }
});

// GET /api/menu/:id - Get single menu item
router.get('/:id', (req, res) => {
  try {
    const item = menuItems.find(item => item.id === req.params.id);
    
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Menu item not found'
      });
    }
    
    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch menu item'
    });
  }
});

module.exports = router;
