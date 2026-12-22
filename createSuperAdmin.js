
import "dotenv/config";
import bcryptjs from "bcryptjs";
import mongoose from "mongoose";
import User from "./src/users/user.model.js";

const { hash } = bcryptjs;

async function createSuperAdmin() {
  try {
    await mongoose.connect(
      `mongodb://127.0.0.1:27017/${process.env.DB_NAME}`,
    );

    const existingAdmin = await User.findOne({
      role: "superAdmin",
    });

    if (existingAdmin) {
      console.log("Super Admin already exists");
      return;
    }

    const password = process.env.SUPER_ADMIN_PASSWORD;

    if (!password) {
      throw new Error("SUPER_ADMIN_PASSWORD is missing from .env");
    }

    const hashedPassword = await hash(password, 12);

    await User.create({
      firstName: "System",
      lastName: "Administrator",
      email: process.env.SUPER_ADMIN_EMAIL,
      password: hashedPassword,
      role: "superAdmin",
    });

    console.log("Super Admin created successfully");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createSuperAdmin();
