const mongoose = require('mongoose');

const AccountSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', // Links this account to a specific User
    required: true 
  },
  availableCash: { 
    type: Number, 
    default: 100000
  },
  investedCash: { 
    type: Number, 
    default: 0 
  },
  totalProfit: { 
    type: Number, 
    default: 0 
  },
  totalLoss: { 
    type: Number, 
    default: 0 
  },
  rank: { 
    type: Number, 
    default: 1000 
  },
  totalTransactions: { 
    type: Number, 
    default: 0 
  }
}, { timestamps: true });

module.exports = mongoose.model('Account', AccountSchema);