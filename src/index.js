import "dotenv/config";
import { app } from "./app.js";
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";

async function startServer() {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI is not set in the environment");
    }

    await mongoose.connect(uri, { dbName: DB_NAME });
    console.log(`MongoDB connected to ${DB_NAME}`);

    const port = Number(process.env.PORT) || 5000;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}

startServer();
