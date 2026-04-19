"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.api = void 0;
const functions = __importStar(require("firebase-functions"));
const admin = __importStar(require("firebase-admin"));
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
admin.initializeApp();
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)({ origin: true }));
const OrderSchema = new mongoose_1.default.Schema({}, { strict: false, timestamps: true });
const OrderMongo = mongoose_1.default.models.Order || mongoose_1.default.model('Order', OrderSchema);
let isConnected = false;
async function connectDB() {
    if (isConnected)
        return;
    const uri = process.env.MONGODB_URI;
    if (!uri)
        throw new Error('MONGODB_URI not set');
    await mongoose_1.default.connect(uri);
    isConnected = true;
}
app.get('/health', (req, res) => {
    res.json({ status: 'ok', domain: 'Firebase Cloud Functions' });
});
app.get('/orders/:orderId', async (req, res) => {
    try {
        await connectDB();
        const order = await OrderMongo.findOne({ orderId: req.params.orderId });
        if (!order)
            return res.status(404).json({ error: 'Order not found' });
        res.json(order);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.post('/orders', async (req, res) => {
    try {
        await connectDB();
        const order = new OrderMongo(req.body);
        await order.save();
        res.json(order);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.post('/users', async (req, res) => {
    try {
        await connectDB();
        const { uid, email, displayName, photoURL, provider } = req.body;
        const UserSchema = new mongoose_1.default.Schema({}, { strict: false });
        const UserMongo = mongoose_1.default.models.User || mongoose_1.default.model('User', UserSchema);
        const user = await UserMongo.findOneAndUpdate({ uid }, { email, displayName, photoURL, provider, lastLogin: new Date() }, { upsert: true, new: true });
        res.json(user);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.post('/newsletter', async (req, res) => {
    try {
        await connectDB();
        const NewsletterSchema = new mongoose_1.default.Schema({ email: { type: String, unique: true } }, { strict: false });
        const NewsletterMongo = mongoose_1.default.models.Newsletter || mongoose_1.default.model('Newsletter', NewsletterSchema);
        const sub = new NewsletterMongo(req.body);
        await sub.save();
        res.json({ success: true });
    }
    catch (err) {
        if (err.code === 11000)
            return res.json({ success: true, message: 'Already subscribed' });
        res.status(500).json({ error: 'Subscription failed' });
    }
});
app.post('/contact', async (req, res) => {
    try {
        await connectDB();
        const ContactSchema = new mongoose_1.default.Schema({}, { strict: false });
        const ContactMongo = mongoose_1.default.models.Contact || mongoose_1.default.model('Contact', ContactSchema);
        const contact = new ContactMongo(req.body);
        await contact.save();
        res.json({ success: true });
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to save contact' });
    }
});
exports.api = functions.https.onRequest(app);
//# sourceMappingURL=index.js.map