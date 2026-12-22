import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectionString = process.env.MONGO_URI;

export const connect = async () => {
  try {
    if (!connectionString) {
      throw new Error("MONGO_URI is missing from environment variables");
    }

    await mongoose.connect(connectionString);

    console.log("MongoDB Atlas connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

export default connect;
