const mongoose = require('mongoose');

const PortfolioSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    symbol: { type: String, required: true },
    quantity: { type: Number, required: true, default: 0 },
    avgPrice: { type: Number, required: true }, // Average buying price
    totalInvestment: { type: Number, required: true }
});

// Unique index to prevent duplicate symbol entries per user
PortfolioSchema.index({ user: 1, symbol: 1 }, { unique: true });

module.exports = mongoose.model('Portfolio', PortfolioSchema);