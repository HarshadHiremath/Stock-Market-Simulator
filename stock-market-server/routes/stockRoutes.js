const express = require('express');
const router = express.Router();
const { searchStocks, getStockDetails } = require('../controllers/stockController');

// Route for the search bar
router.get('/search', searchStocks);

// Route for the "Details" page
router.get('/details/:symbol', getStockDetails);

module.exports = router;