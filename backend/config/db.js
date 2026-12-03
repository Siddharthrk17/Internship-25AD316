const mongoose = require("mongoose");

// Connect to MongoDB using the URI from .env
async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log(`Connected to MongoDB (${mongoose.connection.name})`);
}

module.exports = connectDB;
