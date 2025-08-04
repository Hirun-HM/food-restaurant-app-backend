# Suddi Restaurant Backend

Express.js backend API for the Suddi Restaurant website, providing endpoints for menu management, order processing, reservations, and contact forms.

## 🚀 Features

- **Menu API** - CRUD operations for menu items and categories
- **Order Management** - Process food orders with status tracking
- **Reservations** - Handle table reservations
- **Contact Forms** - Process customer inquiries
- **Rate Limiting** - Protect against abuse
- **CORS Support** - Configured for frontend integration
- **Security** - Helmet.js for security headers

## 📦 Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Start Production Server**
   ```bash
   npm start
   ```

## 🛠️ API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Menu
- `GET /api/menu` - Get all menu items (with filters)
- `GET /api/menu/categories` - Get all categories
- `GET /api/menu/:id` - Get single menu item

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status

### Contact
- `POST /api/contact` - Send contact message
- `POST /api/contact/reservation` - Make reservation
- `GET /api/contact/messages` - Get all messages (admin)
- `GET /api/contact/reservations` - Get all reservations (admin)

## 🔧 Configuration

### Environment Variables
```bash
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### CORS Setup
Configured to accept requests from the frontend URL specified in environment variables.

### Rate Limiting
- 100 requests per 15 minutes per IP
- Configurable via environment variables

## 📚 Usage Examples

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "menuItem": { "id": "1", "name": "Chicken Kottu", "price": 850 },
        "quantity": 2
      }
    ],
    "total": 1700,
    "customerInfo": {
      "name": "John Doe",
      "phone": "+94771234567",
      "email": "john@example.com"
    },
    "orderType": "takeaway"
  }'
```

### Get Menu Items
```bash
curl http://localhost:5000/api/menu?category=noodles&vegetarian=false
```

### Make Reservation
```bash
curl -X POST http://localhost:5000/api/contact/reservation \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "+94771234567",
    "date": "2024-12-25",
    "time": "19:00",
    "guests": "4"
  }'
```

## 🚀 Deployment

Ready for deployment on:
- **Railway**
- **Heroku**
- **DigitalOcean**
- **AWS EC2**
- **Google Cloud Platform**

## 📝 Development

### Scripts
```bash
npm run dev    # Development with nodemon
npm start      # Production server
```

### Project Structure
```
backend/
├── routes/
│   ├── menu.js          # Menu endpoints
│   ├── orders.js        # Order management
│   ├── contact.js       # Contact & reservations
│   ├── auth.js          # Authentication (placeholder)
│   └── reservations.js  # Reservations (placeholder)
├── server.js            # Main server file
├── package.json         # Dependencies
└── .env.example         # Environment template
```

## 🔮 Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- JWT authentication for admin panel
- File upload for menu item images
- Email notifications
- Payment processing integration
- Real-time order tracking with WebSockets
- Admin dashboard API endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

**Backend API for Suddi Restaurant 🍽️**
