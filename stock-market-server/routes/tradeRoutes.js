const express = require('express');
const router = express.Router();
const { executeTrade } = require('../controllers/tradeController');
const auth = require('../middleware/auth'); // Import your existing auth middleware

// @route   POST /api/trade/execute
// @desc    Execute a BUY or SELL order
// @access  Private (Requires Token)
router.post('/execute', auth, executeTrade);

module.exports = router;