const express = require('express');
const router = express.Router();

// Placeholder for reservation routes
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Reservations endpoint - implemented in contact.js'
  });
});

module.exports = router;
