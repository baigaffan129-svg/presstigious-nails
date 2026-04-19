import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Initialize Firebase Admin
admin.initializeApp();

// Load environment from process.env (Firebase Secrets)
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: true }));

// Mongoose Models (Simplified for Function)
const OrderSchema = new mongoose.Schema({}, { strict: false, timestamps: true });
const OrderMongo: any = mongoose.models.Order || (mongoose.model as any)('Order', OrderSchema);

// Connection Helper
let isConnected = false;
async function connectDB() {
  if (isConnected) return;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI not set');
  await mongoose.connect(uri);
  isConnected = true;
}

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', domain: 'Firebase Cloud Functions' });
});

// GET Order Tracking
app.get('/orders/:orderId', async (req, res) => {
  try {
    await connectDB();
    const order = await (OrderMongo as any).findOne({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

// POST New Order (Sync)
app.post('/orders', async (req, res) => {
  try {
    await connectDB();
    const order = new OrderMongo(req.body);
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

// POST Sync User
app.post('/users', async (req, res) => {
  try {
    await connectDB();
    const { uid, email, displayName, photoURL, provider } = req.body;
    const UserSchema = new mongoose.Schema({}, { strict: false });
    const UserMongo: any = mongoose.models.User || (mongoose.model as any)('User', UserSchema);
    
    const user = await (UserMongo as any).findOneAndUpdate(
      { uid },
      { email, displayName, photoURL, provider, lastLogin: new Date() },
      { upsert: true, new: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

// Newsletter
app.post('/newsletter', async (req, res) => {
  try {
    await connectDB();
    const NewsletterSchema = new mongoose.Schema({ email: { type: String, unique: true } }, { strict: false });
    const NewsletterMongo: any = mongoose.models.Newsletter || (mongoose.model as any)('Newsletter', NewsletterSchema);
    const sub = new NewsletterMongo(req.body);
    await sub.save();
    res.json({ success: true });
  } catch (err) {
    if ((err as any).code === 11000) return res.json({ success: true, message: 'Already subscribed' });
    res.status(500).json({ error: 'Subscription failed' });
  }
});

// Contact
app.post('/contact', async (req, res) => {
  try {
    await connectDB();
    const ContactSchema = new mongoose.Schema({}, { strict: false });
    const ContactMongo: any = mongoose.models.Contact || (mongoose.model as any)('Contact', ContactSchema);
    const contact = new ContactMongo(req.body);
    await contact.save();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save contact' });
  }
});

// Export the Cloud Function
export const api = functions.https.onRequest(app);
