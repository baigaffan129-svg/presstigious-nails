# Presstigious Nails - Backend API Documentation

## Overview
This is a full backend system for the Presstigious Nails e-commerce platform built with Express.js, Firebase, and TypeScript.

## Setup Instructions

### 1. Installation
```bash
npm install
```

The following packages have been added:
- `cors` - Cross-Origin Resource Sharing support
- `express` - Web framework
- `jsonwebtoken` - JWT authentication
- `firebase` - Backend integration
- `stripe` - Payment processing

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Telegram Bot Integration (Optional)
TELEGRAM_BOT_TOKEN=your_telegram_bot_token
TELEGRAM_CHAT_ID=your_telegram_chat_id

# Gemini AI API
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Running the Server

Development mode:
```bash
npm run dev
```

Production build:
```bash
npm run build
npm start
```

The server will run on `http://localhost:3000`

---

## API Endpoints

### Health Check
**GET** `/api/health`
- Returns server status
- No authentication required

Response:
```json
{
  "status": "ok",
  "timestamp": "2024-04-19T10:30:00Z"
}
```

---

## Products API

### Get All Products
**GET** `/api/products?category=Glam`
- Returns all products or filtered by category
- Query: `category` (optional)

Response:
```json
[
  {
    "id": "1",
    "name": "Diamond Gloss Press-On Nails",
    "price": 45.99,
    "image": "...",
    "category": "Glam",
    "description": "...",
    "stock": 50
  }
]
```

### Get Single Product
**GET** `/api/products/:id`
- Returns specific product details

### Search Products
**GET** `/api/search?q=diamond`
- Search products by name or description

---

## Orders API

### Create Order
**POST** `/api/orders`

Request:
```json
{
  "userId": "user123",
  "items": [
    { "id": "1", "quantity": 2, "price": 45.99 }
  ],
  "total": 91.98
}
```

Response:
```json
{
  "id": "ORD-1713607200000",
  "userId": "user123",
  "items": [...],
  "total": 91.98,
  "status": "pending",
  "createdAt": "2024-04-19T10:30:00Z"
}
```

### Get User Orders
**GET** `/api/orders/:userId`
- Returns all orders for a specific user

### Get Order Details
**GET** `/api/orders/:userId/:orderId`
- Returns specific order information

### Update Order Status
**PATCH** `/api/orders/:orderId`

Request:
```json
{
  "status": "shipped"
}
```

Possible statuses: `pending`, `processing`, `shipped`, `delivered`, `cancelled`

---

## User API

### Register User
**POST** `/api/auth/register`

Request:
```json
{
  "id": "firebase-uid",
  "email": "user@example.com",
  "name": "John Doe",
  "phone": "+1234567890"
}
```

Response:
```json
{
  "user": {
    "id": "firebase-uid",
    "email": "user@example.com",
    "name": "John Doe",
    "phone": "+1234567890"
  },
  "token": "jwt-token-here"
}
```

### Get User Profile
**GET** `/api/users/:userId`
- Returns user profile information

### Update User Profile
**PATCH** `/api/users/:userId`

Request:
```json
{
  "name": "Updated Name",
  "phone": "+1234567890"
}
```

---

## Contact & Support API

### Submit Contact Form
**POST** `/api/contact`

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Product Inquiry",
  "message": "I would like to know more about..."
}
```

Response:
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

**Note**: Messages are sent to Telegram if configured in environment variables.

---

## Payment API

### Create Payment Intent
**POST** `/api/payments/intent`

Request:
```json
{
  "amount": 99.99,
  "currency": "USD"
}
```

Response:
```json
{
  "id": "pi_1234567890",
  "amount": 99.99,
  "currency": "USD",
  "status": "pending",
  "createdAt": "2024-04-19T10:30:00Z"
}
```

---

## Cart API

### Get Cart Recommendations
**POST** `/api/cart/recommendations`

Request:
```json
{
  "items": [
    { "id": "1" },
    { "id": "2" }
  ]
}
```

Response:
```json
[
  {
    "id": "3",
    "name": "French Luxe Tips",
    "price": 34.99,
    "category": "Classic",
    ...
  }
]
```

---

## Shipping API

### Calculate Shipping
**POST** `/api/shipping/calculate`

Request:
```json
{
  "zipCode": "10001",
  "total": 150.00
}
```

Response:
```json
{
  "shippingCost": 0,
  "estimatedDays": 3,
  "method": "Standard Shipping"
}
```

**Note**: Free shipping on orders over $100

---

## Newsletter API

### Subscribe to Newsletter
**POST** `/api/newsletter/subscribe`

Request:
```json
{
  "email": "user@example.com"
}
```

Response:
```json
{
  "success": true,
  "message": "Subscribed successfully"
}
```

---

## Reviews API

### Get Product Reviews
**GET** `/api/reviews/:productId`

Response:
```json
[
  {
    "id": "rev_1234567890",
    "productId": "1",
    "userId": "user123",
    "rating": 5,
    "comment": "Excellent quality!",
    "createdAt": "2024-04-19T10:30:00Z"
  }
]
```

### Submit Product Review
**POST** `/api/reviews`

Request:
```json
{
  "productId": "1",
  "userId": "user123",
  "rating": 5,
  "comment": "Amazing product!"
}
```

---

## Admin API

### Get Analytics
**GET** `/api/admin/analytics`

Response:
```json
{
  "totalOrders": 125,
  "totalRevenue": 5247.50,
  "totalCustomers": 89,
  "avgOrderValue": 41.98
}
```

### Get Low Stock Products
**GET** `/api/admin/low-stock`

Response:
```json
[
  {
    "id": "1",
    "name": "Diamond Gloss Press-On Nails",
    "stock": 15
  }
]
```

### Update Product Stock
**PATCH** `/api/admin/products/:id/stock`

Request:
```json
{
  "quantity": 100
}
```

---

## Using the API Client in Frontend

Import the API client in your components:

```typescript
import { apiClient } from '@/lib/api';

// Get products
const { success, data, error } = await apiClient.getProducts('Glam');

// Create order
const order = await apiClient.createOrder(userId, cartItems, total);

// Submit contact form
await apiClient.submitContactForm(name, email, phone, subject, message);
```

---

## Error Handling

All API endpoints return errors in this format:

```json
{
  "error": "Error message here"
}
```

HTTP Status Codes:
- `200` - Success
- `400` - Bad Request (missing fields, invalid data)
- `404` - Not Found (resource doesn't exist)
- `500` - Server Error

---

## Database Structure (In-Memory for MVP)

For production, replace with:
- **MongoDB** - Document database
- **PostgreSQL** - Relational database
- **Firebase Firestore** - Serverless database

Current data structures:
- **Products** - Array of product objects
- **Orders** - Array of order transactions
- **Users** - Map of user profiles
- **Reviews** - Array of product reviews

---

## Authentication

The system uses JWT tokens for authentication. Include the token in request headers:

```
Authorization: Bearer <jwt-token>
```

JWT is returned from the `/api/auth/register` endpoint.

---

## CORS Configuration

CORS is enabled for all routes. Configure allowed origins in production:

```typescript
app.use(cors({
  origin: ['https://yourdomain.com', 'https://www.yourdomain.com'],
  credentials: true
}));
```

---

## Deployment

### Vercel
```bash
vercel deploy
```

### Heroku
```bash
heroku login
heroku create presstigious-nails
git push heroku main
```

### Docker
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Security Considerations

1. **Environment Variables**: Never commit `.env` files
2. **Rate Limiting**: Add rate limiting for production
3. **Validation**: Validate all inputs on backend
4. **Authentication**: Implement JWT middleware
5. **HTTPS**: Always use HTTPS in production
6. **Database**: Use parameterized queries to prevent SQL injection
7. **CORS**: Restrict to known domains only

---

## Future Enhancements

- [ ] Real database integration (MongoDB/PostgreSQL)
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Advanced payment processing (Stripe/PayPal)
- [ ] Admin dashboard
- [ ] Order tracking with real-time updates
- [ ] Inventory management
- [ ] Customer analytics
- [ ] Loyalty program
- [ ] Discount codes and promotions
