import express from 'express';
import cors from 'cors';
import { connectDB } from '../src/lib/mongodb';
import { app as expressApp } from '../server';

const app = express();
app.use(cors());
app.use(express.json());

export default async (req: any, res: any) => {
  try {
    await connectDB();
    // Use the existing app logic
    return expressApp(req, res);
  } catch (err: any) {
    console.error('Vercel API Error:', err);
    res.status(500).json({ error: err.message });
  }
};
