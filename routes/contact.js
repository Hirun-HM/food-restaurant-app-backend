const express = require('express');
const router = express.Router();

// In-memory storage for contact messages and reservations
let messages = [];
let reservations = [];
let messageIdCounter = 1;
let reservationIdCounter = 1;

// POST /api/contact - Send contact message
router.post('/', (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and message are required'
      });
    }
    
    // Create new message
    const newMessage = {
      id: messageIdCounter.toString(),
      name,
      email,
      phone: phone || null,
      subject: subject || 'General Inquiry',
      message,
      timestamp: new Date().toISOString(),
      status: 'unread'
    };
    
    messages.push(newMessage);
    messageIdCounter++;
    
    res.status(201).json({
      success: true,
      data: newMessage,
      message: 'Message sent successfully. We will get back to you within 24 hours.'
    });
  } catch (error) {
    console.error('Contact message error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send message'
    });
  }
});

// POST /api/contact/reservation - Make reservation
router.post('/reservation', (req, res) => {
  try {
    const { name, email, phone, date, time, guests, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, phone, date, time, and number of guests are required'
      });
    }
    
    // Validate date is not in the past
    const reservationDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (reservationDate < today) {
      return res.status(400).json({
        success: false,
        error: 'Reservation date cannot be in the past'
      });
    }
    
    // Create new reservation
    const newReservation = {
      id: reservationIdCounter.toString(),
      name,
      email,
      phone,
      date,
      time,
      guests: parseInt(guests),
      specialRequests: message || null,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    
    reservations.push(newReservation);
    reservationIdCounter++;
    
    res.status(201).json({
      success: true,
      data: newReservation,
      message: 'Reservation request submitted successfully. We will confirm your booking within 2 hours.'
    });
  } catch (error) {
    console.error('Reservation error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create reservation'
    });
  }
});

// GET /api/contact/messages - Get all messages (admin only)
router.get('/messages', (req, res) => {
  try {
    res.json({
      success: true,
      data: messages,
      total: messages.length
    });
  } catch (error) {
    console.error('Messages fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch messages'
    });
  }
});

// GET /api/contact/reservations - Get all reservations (admin only)
router.get('/reservations', (req, res) => {
  try {
    res.json({
      success: true,
      data: reservations,
      total: reservations.length
    });
  } catch (error) {
    console.error('Reservations fetch error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch reservations'
    });
  }
});

module.exports = router;
