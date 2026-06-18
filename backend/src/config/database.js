import mongoose from 'mongoose';
import dotenv from 'dotenv'; 
dotenv.config()

const connectDB = async () => {
  try {
    console.log(`🔗 Attempting to connect to MongoDB...`);
    console.log(`📍 URI: ${process.env.MONGODB_URI?.substring(0, 60)}...`);
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    console.error(`📍 URI was: ${process.env.MONGODB_URI?.substring(0, 60)}...`);
    // Don't exit - allow server to run so we can debug
    return null;
  }
};

export default connectDB;
