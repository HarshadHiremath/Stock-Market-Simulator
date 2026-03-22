const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Attempt to connect using the URI from your .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`🏦 Stock Market Simulator Database Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Connection Error: ${error.message}`);
    // Exit process with failure (1) if connection fails
    process.exit(1);
  }
};

module.exports = connectDB;