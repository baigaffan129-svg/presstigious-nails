import { app, connectDB } from '../server';

export default async (req: any, res: any) => {
  // Ensure DB connection is established before handling the request
  await connectDB();
  
  // Forward the request to the Express app
  return app(req, res);
};
