import mongoose from "mongoose";
import { config } from "./env.js";

export async function connectDb() {
  console.log(config.mongoUri)
  try {
    await mongoose.connect(config.mongoUri, {
      dbName: "RfgProject"   // your database name
    });

    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
}
