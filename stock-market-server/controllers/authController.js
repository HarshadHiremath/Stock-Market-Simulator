const User = require('../models/user');
const Account = require('../models/account');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- SIGN UP LOGIC ---
exports.signUp = async (req, res) => {
    try {
        const { firstName, lastName, email, password, phone } = req.body;

        // 1. Check if user already exists
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: "Email already registered in Terminal" });

        // 2. Secure the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Save User Profile
        user = new User({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            phone
        });
        await user.save();

        // 4. Initialize Financial Account for this User
        const newAccount = new Account({
            user: user._id,
            availableCash: 100000, // Starting capital as discussed
            investedCash: 0,
            rank: 1000
        });
        await newAccount.save();

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        
        res.status(201).json({ 
            token,
            user: { id: user._id, name: user.firstName, email: user.email },
            account: { balance: newAccount.availableCash, rank: newAccount.rank }
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error during Registration");
    }
};

// --- SIGN IN LOGIC ---
exports.signIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find User
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "Invalid Credentials" });

        // 2. Verify Password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid Credentials" });

        // 3. Fetch their linked Financial Account
        const account = await Account.findOne({ user: user._id });

        // 4. Create Access Token (JWT)
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        // 5. Return Token + Essential Data
        res.json({
            token,
            user: {
                id: user._id,
                name: user.firstName,
                email: user.email
            },
            account: {
                balance: account.availableCash,
                rank: account.rank
            }
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error during Login");
    }
};