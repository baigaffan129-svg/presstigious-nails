import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { connectDB } from './src/lib/mongodb';
import UserMongo from './src/models/User';
import OrderMongo from './src/models/Order';
import CartMongo from './src/models/Cart';
import AddressMongo from './src/models/Address';
import SettingsMongo from './src/models/Settings';
import ContactMongo from './src/models/Contact';
import NewsletterMongo from './src/models/Newsletter';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// CORS configuration for production
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://presstigious-nails.web.app',
  'https://presstigious-nails.firebaseapp.com'
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Origin Not Allowed By Luxury CORS Policies 🎀'));
    }
  },
  credentials: true
}));

// In-memory database (replace with real DB in production)
interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
}

interface Order {
  id: string;
  userId: string;
  items: any[];
  total: number;
  status: string;
  createdAt: Date;
}

interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

const products: Product[] = [
  { id: '1', name: 'Diamond Gloss Press-On Nails', price: 45.99, image: 'https://picsum.photos/seed/nails1/400/400', category: 'Glam', description: 'Luxurious diamond-finished press-on nails', stock: 50 },
  { id: '2', name: 'Lavender Queen Set', price: 39.99, image: 'https://picsum.photos/seed/nails2/400/400', category: 'Pastel', description: 'Soft lavender colored elegant nails', stock: 35 },
  { id: '3', name: 'French Luxe Tips', price: 34.99, image: 'https://picsum.photos/seed/nails3/400/400', category: 'Classic', description: 'Classic French manicure style', stock: 60 },
  { id: '4', name: 'Pink Pearl Glam', price: 42.00, image: 'https://picsum.photos/seed/nails4/400/400', category: 'Glam', description: 'Pearl-finish pink glamorous nails', stock: 40 },
  { id: '5', name: 'Holographic Fantasy', price: 49.99, image: 'https://picsum.photos/seed/nails5/400/400', category: 'Glossy', description: 'Stunning holographic rainbow nails', stock: 25 },
];

const orders: Order[] = [];
const users: Map<string, User> = new Map();

  // ============ HEALTH CHECK ============
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // ============ PRODUCTS API ============
  // Get all products
  app.get('/api/products', (req, res) => {
    const category = req.query.category as string;
    const filtered = category ? products.filter(p => p.category === category) : products;
    res.json(filtered);
  });

  // Get single product
  app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  });

  // Search products
  app.get('/api/search', (req, res) => {
    const q = (req.query.q as string)?.toLowerCase() || '';
    const results = products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    res.json(results);
  });

  // ============ ORDERS API ============
  // Create order
  app.post('/api/orders', (req, res) => {
    const { userId, items, total } = req.body;
    if (!userId || !items || !total) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const order: Order = {
      id: `ORD-${Date.now()}`,
      userId,
      items,
      total,
      status: 'pending',
      createdAt: new Date(),
    };

    orders.push(order);
    res.json(order);
  });

  // Get user orders
  app.get('/api/orders/:userId', (req, res) => {
    const userOrders = orders.filter(o => o.userId === req.params.userId);
    res.json(userOrders);
  });

  // Get order details
  app.get('/api/orders/:userId/:orderId', (req, res) => {
    const order = orders.find(o => o.id === req.params.orderId && o.userId === req.params.userId);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  });

  // Update order status
  app.patch('/api/orders/:orderId', (req, res) => {
    const { status } = req.body;
    const order = orders.find(o => o.id === req.params.orderId);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    order.status = status;
    res.json(order);
  });

  // ============ USER API ============
  // Register user
  app.post('/api/auth/register', (req, res) => {
    const { id, email, name, phone } = req.body;
    if (!id || !email || !name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const user: User = { id, email, name, phone };
    users.set(id, user);
    
    const token = jwt.sign({ userId: id, email }, process.env.JWT_SECRET || 'your-secret-key', {
      expiresIn: '7d',
    });

    res.json({ user, token });
  });

  // Get user profile
  app.get('/api/users/:id', (req, res) => {
    const user = users.get(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  });

  // Update user profile
  app.patch('/api/users/:id', (req, res) => {
    const user = users.get(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const updated = { ...user, ...req.body };
    users.set(req.params.id, updated);
    res.json(updated);
  });

  // ============ CONTACT & SUPPORT API ============
  // Submit contact form
  app.post('/api/contact', async (req, res) => {
    const { name, email, phone, message, subject } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
      console.warn('Telegram integration not configured');
      return res.status(200).json({ success: true, message: 'Contact form received' });
    }

    try {
      const text = `🎀 New Contact from Presstigious Nails\n\n👤 Name: ${name}\n📧 Email: ${email}\n📱 Phone: ${phone || 'N/A'}\n📝 Subject: ${subject || 'General'}\n💬 Message: ${message}`;
      const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: CHAT_ID, text }),
      });

      const data = await response.json();
      res.json({ success: data.ok, message: 'Message sent successfully' });
    } catch (error) {
      console.error('Telegram Error:', error);
      res.status(500).json({ error: 'Failed to send message' });
    }
  });

  // ============ PAYMENT API ============
  // Create payment intent (Stripe placeholder)
  app.post('/api/payments/intent', (req, res) => {
    const { amount, currency = 'USD' } = req.body;
    if (!amount) return res.status(400).json({ error: 'Amount required' });

    // In production, use actual Stripe API
    const paymentIntent = {
      id: `pi_${Date.now()}`,
      amount,
      currency,
      status: 'pending',
      createdAt: new Date(),
    };

    res.json(paymentIntent);
  });

  // ============ CART API ============
  // Get cart recommendations
  app.post('/api/cart/recommendations', (req, res) => {
    const { items } = req.body;
    const categories = items.map(item => products.find(p => p.id === item.id)?.category).filter(Boolean);
    const recommendations = products.filter(p => categories.includes(p.category) && !items.find(item => item.id === p.id)).slice(0, 3);
    res.json(recommendations);
  });

  // ============ SHIPPING API ============
  // Calculate shipping
  app.post('/api/shipping/calculate', (req, res) => {
    const { zipCode, total } = req.body;
    const shippingCost = total > 100 ? 0 : 9.99;
    res.json({
      shippingCost,
      estimatedDays: 3,
      method: 'Standard Shipping',
    });
  });

  // ============ NEWSLETTER API ============
  // Subscribe to newsletter
  app.post('/api/newsletter/subscribe', (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email required' });

    // In production, save to email service
    res.json({ success: true, message: 'Subscribed successfully' });
  });

  // ============ REVIEWS API ============
  const reviews: any[] = [];

  // Get product reviews
  app.get('/api/reviews/:productId', (req, res) => {
    const productReviews = reviews.filter(r => r.productId === req.params.productId);
    res.json(productReviews);
  });

  // Add review
  app.post('/api/reviews', (req, res) => {
    const { productId, userId, rating, comment } = req.body;
    if (!productId || !userId || !rating) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const review = {
      id: `rev_${Date.now()}`,
      productId,
      userId,
      rating,
      comment,
      createdAt: new Date(),
    };

    reviews.push(review);
    res.json(review);
  });

  // ============ ADMIN API (BASIC) ============
  // Get analytics
  app.get('/api/admin/analytics', (req, res) => {
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
    const totalCustomers = users.size;

    res.json({
      totalOrders,
      totalRevenue,
      totalCustomers,
      avgOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0,
    });
  });

  // Get low stock products
  app.get('/api/admin/low-stock', (req, res) => {
    const threshold = 20;
    const lowStock = products.filter(p => p.stock < threshold);
    res.json(lowStock);
  });

  // Update product stock
  app.patch('/api/admin/products/:id/stock', (req, res) => {
    const { quantity } = req.body;
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    product.stock = quantity;
    res.json(product);
  });


  // ============ MONGODB APIs ============
  
  // Save/Update User
  app.post('/api/mongo/users', async (req, res) => {
    try {
      const { uid, email, displayName, photoURL, provider } = req.body;
      const user = await (UserMongo as any).findOneAndUpdate(
        { uid },
        { email, displayName, photoURL, provider, lastLogin: new Date() },
        { upsert: true, new: true }
      );
      res.json(user);
    } catch (err) {
      console.error('Mongo User Error:', err);
      res.status(500).json({ error: 'Failed to sync user to MongoDB' });
    }
  });

  // Save full Order
  app.get('/api/mongo/orders/:orderId', async (req, res) => {
  try {
    const order = await (OrderMongo as any).findOne({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.post('/api/mongo/orders', async (req, res) => {
    try {
      const order = new OrderMongo(req.body);
      await order.save();
      res.json(order);
    } catch (err) {
      console.error('Mongo Order Error:', err);
      res.status(500).json({ error: 'Failed to save order to MongoDB' });
    }
  });

  // Sync Cart
  app.post('/api/mongo/carts/:uid', async (req, res) => {
    try {
      const { uid } = req.params;
      const { items } = req.body;
      const cart = await (CartMongo as any).findOneAndUpdate(
        { uid },
        { items, updatedAt: new Date() },
        { upsert: true, new: true }
      );
      res.json(cart);
    } catch (err) {
      console.error('Mongo Cart Error:', err);
      res.status(500).json({ error: 'Failed to sync cart to MongoDB' });
    }
  });

  // Get Cart
  app.get('/api/mongo/carts/:uid', async (req, res) => {
    try {
      const cart = await (CartMongo as any).findOne({ uid: req.params.uid });
      res.json(cart?.items || []);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch cart' });
    }
  });

  // Addresses
  app.post('/api/mongo/addresses', async (req, res) => {
    try {
      const addr = new AddressMongo(req.body);
      await addr.save();
      res.json(addr);
    } catch (err) {
      res.status(500).json({ error: 'Failed to save address' });
    }
  });

  app.get('/api/mongo/addresses/:uid', async (req, res) => {
    try {
      const addresses = await (AddressMongo as any).find({ uid: req.params.uid }).sort({ createdAt: -1 });
      res.json(addresses);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch addresses' });
    }
  });

  app.delete('/api/mongo/addresses/:id', async (req, res) => {
    try {
      await (AddressMongo as any).findByIdAndDelete(req.params.id);
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Failed to delete address' });
    }
  });

  // Settings
  app.get('/api/mongo/settings/:uid', async (req, res) => {
    try {
      const settings = await (SettingsMongo as any).findOne({ uid: req.params.uid });
      res.json(settings || {});
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch settings' });
    }
  });

  app.patch('/api/mongo/settings/:uid', async (req, res) => {
    try {
      const settings = await (SettingsMongo as any).findOneAndUpdate(
        { uid: req.params.uid },
        { ...req.body, updatedAt: new Date() },
        { upsert: true, new: true }
      );
      res.json(settings);
    } catch (err) {
      res.status(500).json({ error: 'Failed to update settings' });
    }
  });

  // Contact Form
  app.post('/api/mongo/contact', async (req, res) => {
    try {
      const contact = new ContactMongo(req.body);
      await contact.save();
      res.json({ success: true });
    } catch (err) {
      res.status(500).json({ error: 'Failed to save contact message' });
    }
  });

  // Newsletter
  app.post('/api/mongo/newsletter', async (req, res) => {
    try {
      const sub = new NewsletterMongo(req.body);
      await sub.save();
      res.json({ success: true });
    } catch (err) {
      if ((err as any).code === 11000) {
        return res.json({ success: true, message: 'Already subscribed' });
      }
      res.status(500).json({ error: 'Subscription failed' });
    }
  });

// - [ ] Verify local development still works
// - [ ] Final deployment to Firebase Cloud Functions

  // Vite Middleware & Static Assets
  // NOTE: In Cloud Functions, Hosting handles the static files.
  // We only need this for local dev or a standalone server.
  if (process.env.NODE_ENV !== 'production' && !process.env.FIREBASE_CONFIG) {
    createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    }).then((vite) => {
      app.use(vite.middlewares);
    });
  } else if (process.env.NODE_ENV === 'production' && !process.env.FIREBASE_CONFIG) {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

export { app, connectDB };

// Start server if run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const PORT = Number(process.env.PORT) || 3000;
  connectDB().then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Presstigious Nails Server running on http://localhost:${PORT}`);
    });
  });
}
