import mongoose from "mongoose";

const uri = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASS}@cluster0.klxwy18.mongodb.net/mef_attendance?retryWrites=true&w=majority`;

// Global cache for serverless environments
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  // Return cached connection if it exists
  if (cached.conn) {
    console.log("✅ Using cached MongoDB connection");
    return cached.conn;
  }

  // If no cached promise, create a new connection
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 10000, // 10 seconds
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
      maxPoolSize: 10,
      family: 4, // Use IPv4, skip trying IPv6
    };

    console.log("🔄 Creating new MongoDB connection...");

    cached.promise = mongoose
      .connect(uri, opts)
      .then((mongoose) => {
        console.log("✅ Connected to MongoDB Atlas successfully!");
        return mongoose;
      })
      .catch((err) => {
        console.error("❌ Failed to connect to MongoDB Atlas:", err.message);
        cached.promise = null;
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
};

export default connectDB;
