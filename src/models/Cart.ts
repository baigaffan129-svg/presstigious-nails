import mongoose from 'mongoose';

const CartSchema = new mongoose.Schema({
  uid: { type: String, required: true, unique: true }, // Firebase UID
  items: [{
    id: String,
    name: String,
    price: Number,
    image: String,
    quantity: Number,
  }],
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Cart || mongoose.model('Cart', CartSchema);
