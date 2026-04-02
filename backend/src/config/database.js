import mongoose from 'mongoose';
import env from './env.js';

export const connectDB = async () => {
  try {
    mongoose.set('strictQuery', false);

    await mongoose.connect(env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
      maxPoolSize: 10,
    });

    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
    console.warn('⚠️ Starting server without database connection (read-only endpoints may still work).');
    // Do not exit here so we can continue with read-only API endpoints (e.g., public price).
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('✓ MongoDB disconnected successfully');
  } catch (error) {
    console.error('✗ MongoDB disconnection failed:', error.message);
    process.exit(1);
  }
};

export default mongoose;
