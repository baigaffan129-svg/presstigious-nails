import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema({
  uid: { type: String, required: true, unique: true }, // Firebase UID
  notifications: { type: Boolean, default: true },
  emailAlerts: { type: Boolean, default: true },
  smsAlerts: { type: Boolean, default: false },
  preferredCurrency: { type: String, default: 'USD' },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);
