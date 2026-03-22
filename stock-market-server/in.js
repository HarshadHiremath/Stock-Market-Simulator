const YahooFinance = require('yahoo-finance2').default;

// ✅ create instance first
const yahooFinance = new YahooFinance();

async function getStock() {
  try {
    const quote = await yahooFinance.quote('TCS.NS');
    console.log(quote);
  } catch (err) {
    console.error("Error:", err);
  }
}

getStock();