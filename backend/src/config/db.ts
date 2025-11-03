import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || '';

async function connectDB() {
  if (!MONGODB_URI) throw new Error('MONGODB_URI is not defined');

  await mongoose.connect(MONGODB_URI, {
    dbName: process.env.MONGODB_DB || undefined
  } as mongoose.ConnectOptions);

  console.log('Connected to MongoDB');
}

export default connectDB;
