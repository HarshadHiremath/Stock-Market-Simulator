require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// 1. Connect to MongoDB Atlas
connectDB();

// 2. Middleware
app.use(cors()); // Allows your React app to talk to the server
app.use(express.json()); // Allows the server to read JSON data

// 3. Define Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/stocks', require('./routes/stockRoutes'));
app.use('/api/trade', require('./routes/tradeRoutes'));

// 4. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Stock Market Simulator Terminal active on Port: ${PORT}`);
    console.log(`📡 Ready for Postman Testing at http://localhost:${PORT}/api/auth/`);
});