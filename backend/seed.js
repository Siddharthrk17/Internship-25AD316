const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");

const seedUsers = [
  {
    name: "Regular User",
    email: "user@example.com",
    password: "password123",
    role: "user"
  },
  {
    name: "Admin User",
    email: "admin@example.com",
    password: "password123",
    role: "admin"
  }
];

async function seedDatabase() {
  try {
    await connectDB();

    for (const item of seedUsers) {
      const existing = await User.findOne({ email: item.email });
      if (existing) {
        console.log(`Skipped existing user: ${item.email} (${existing.role})`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(item.password, 10);
      await User.create({
        name: item.name,
        email: item.email,
        password: hashedPassword,
        role: item.role
      });
      console.log(`Created user: ${item.email} (${item.role})`);
    }
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
