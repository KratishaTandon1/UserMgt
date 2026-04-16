import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import { MongoMemoryServer } from 'mongodb-memory-server';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// DB Connection
const connectDB = async () => {
  let uri = process.env.MONGO_URI;

  if (!uri || uri.includes('127.0.0.1')) {
    console.log('No external MONGO_URI detected. Starting in-memory MongoDB for local testing...');
    const mongoServer = await MongoMemoryServer.create();
    uri = mongoServer.getUri();
  }

  mongoose.connect(uri as string)
    .then(() => {
      console.log(`Connected to MongoDB at ${uri}`);
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => console.error('MongoDB connection error:', err));
};

connectDB();
