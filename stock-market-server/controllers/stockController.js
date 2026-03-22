const YahooFinance = require('yahoo-finance2').default;
const yahooFinance = new YahooFinance(); // Create the instance here

// --- SEARCH FOR COMPANIES ---
exports.searchStocks = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query || query.trim() === "") return res.json([]);

        const results = await yahooFinance.search(query);
        
        const stocks = results.quotes
            // FIX: Only map objects that have a symbol and longname/shortname
            .filter(s => s.symbol && (s.longname || s.shortname))
            .map(s => ({
                exchange: s.exchange,
                shortname: s.shortname,
                quoteType: s.quoteType,
                symbol: s.symbol,
                index: 'quotes',
                score: s.score,
                typeDisp: s.typeDisp,
                longname: s.longname,
                exchDisp: s.exchDisp,
                industry: s.industry || "General Equity"
            }));

        res.json(stocks);
    } catch (err) {
        res.status(500).json({ msg: "Terminal Error", error: err.message });
    }
};

// --- GET FULL DEEP ANALYTICS ---
exports.getStockDetails = async (req, res) => {
    try {
        const { symbol } = req.params;
        
        // Use the instance 'yahooFinance' to call quote
        const quote = await yahooFinance.quote(symbol);
        
        if (!quote) return res.status(404).json({ msg: "Stock not found" });
        res.json(quote);
    } catch (err) {
        console.error("Yahoo Quote Error:", err);
        res.status(500).json({ msg: "Error retrieving analytics" });
    }
};