const Portfolio = require('../models/Portfolio');
const Transaction = require('../models/Transaction');
const Account = require('../models/account'); // Assuming you have an Account model for balance

exports.executeTrade = async (req, res) => {
    try {
        const { symbol, quantity, price, action } = req.body;
        const userId = req.user.id; // From Auth Middleware
        const totalCost = quantity * price;

        let account = await Account.findOne({ user: userId });
        
        if (action === 'BUY') {
            if (account.availableCash < totalCost) {
                return res.status(400).json({ msg: "Insufficient Funds" });
            }
            
            // Update Balance
            account.availableCash -= totalCost;
            
            // Update Portfolio
            let holding = await Portfolio.findOne({ user: userId, symbol });
            if (holding) {
                holding.avgPrice = ((holding.avgPrice * holding.quantity) + totalCost) / (holding.quantity + quantity);
                holding.quantity += quantity;
                holding.totalInvestment += totalCost;
                await holding.save();
            } else {
                await Portfolio.create({
                    user: userId, symbol, quantity, avgPrice: price, totalInvestment: totalCost
                });
            }
        } else { // SELL Logic
            let holding = await Portfolio.findOne({ user: userId, symbol });
            if (!holding || holding.quantity < quantity) {
                return res.status(400).json({ msg: "Insufficient Shares" });
            }
            
            account.availableCash += totalCost;
            holding.quantity -= quantity;
            holding.totalInvestment -= (holding.avgPrice * quantity);
            
            if (holding.quantity === 0) await holding.remove();
            else await holding.save();
        }

        await account.save();
        await Transaction.create({ user: userId, symbol, action, quantity, price, totalAmount: totalCost });

        res.json({ msg: "Trade Executed Successfully", balance: account.availableCash });
    } catch (err) {
        res.status(500).send("Trade Terminal Error");
    }
};