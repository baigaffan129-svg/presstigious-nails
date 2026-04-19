import mongoose from 'mongoose';

const AddressSchema = new mongoose.Schema({
  uid: { type: String, required: true }, // Firebase UID
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zip: { type: String, required: true },
  country: { type: String, default: 'US' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Address || mongoose.model('Address', AddressSchema);
