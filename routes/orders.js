const express = require('express');
const router = express.Router();

// In-memory storage for orders (in production, use a database)
let orders = [];
let orderIdCounter = 1;

// POST /api/orders - Create new order
router.post('/', (req, res) => {
  try {
    const { items, total, customerInfo, orderType } = req.body;
    
    // Validate required fields
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Order must contain at least one item'
      });
    }
    
    if (!customerInfo || !customerInfo.name || !customerInfo.phone) {
      return res.status(400).json({
        success: false,
        error: 'Customer name and phone are required'
      });
    }
    
    if (!orderType || !['dine-in', 'takeaway', 'delivery'].includes(orderType)) {
      return res.status(400).json({
        success: false,
        error: 'Valid order type is required'
      });
    }
    
    // Create new order
    const newOrder = {
      id: orderIdCounter.toString(),
      items,
      total,
      customerInfo,
      orderType,
      status: 'pending',
      orderTime: new Date().toISOString(),
      estimatedTime: orderType === 'dine-in' ? 25 : orderType === 'takeaway' ? 20 : 40
    };
    
    orders.push(newOrder);
    orderIdCounter++;
    
    res.status(201).json({
      success: true,
      data: newOrder,
      message: 'Order placed successfully'
    });
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create order'
    });
  }
});

// GET /api/orders/:id - Get order by ID
router.get('/:id', (req, res) => {
  try {
    const order = orders.find(order => order.id === req.params.id);
    
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }
    
    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    console.error('Order fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch order'
    });
  }
});

// PUT /api/orders/:id/status - Update order status
router.put('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'preparing', 'ready', 'delivered'];
    
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Valid status is required'
      });
    }
    
    const orderIndex = orders.findIndex(order => order.id === req.params.id);
    
    if (orderIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    }
    
    orders[orderIndex].status = status;
    
    res.json({
      success: true,
      data: orders[orderIndex],
      message: 'Order status updated successfully'
    });
  } catch (error) {
    console.error('Order update error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update order status'
    });
  }
});

module.exports = router;
