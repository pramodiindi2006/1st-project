import "dotenv/config";
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";

async function connectDB() {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI is not set in the environment");
    }

    await mongoose.connect(uri, { dbName: DB_NAME });
    console.log(`MongoDB connected to ${DB_NAME}`);
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}

connectDB();
