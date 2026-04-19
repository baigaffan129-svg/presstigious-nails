import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  uid: { type: String, required: true }, // Firebase UID
  email: { type: String, required: true },
  contact: {
    firstName: String,
    lastName: String,
    phone: String,
  },
  shipping: {
    street: String,
    apartment: String,
    city: String,
    state: String,
    zip: String,
    country: String,
    method: String,
    price: Number,
  },
  items: [{
    id: String,
    name: String,
    price: Number,
    image: String,
    quantity: Number,
  }],
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  total: { type: Number, required: true },
  paymentMethod: { type: String },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);
