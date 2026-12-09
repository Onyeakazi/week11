const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Helper function to generate JWT (New Day 2 Concept)
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role }, // Payload (includes ID and Role for authorization)
    process.env.JWT_SECRET,            // Cryptographic Secret
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

// @route   POST /api/auth/register (From Day 1 - Updated to return Token)
exports.registerUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    // 1. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, error: "User already exists" });
    }

    // 2. Create User (password is hashed automatically by our Mongoose hook!)
    const user = await User.create({ email, password, role });
    
    // 3. Generate Token for instant login experience
    const token = generateToken(user);
    
    res.status(201).json({ 
      success: true, 
      token, 
      message: "Registration successful" 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @route   POST /api/auth/login (Updated with Day 2 JWT Generation)
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({ success: false, error: "Provide email and password" });
    }

    // 2. Find user in the database
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, error: "Invalid Credentials" });
    }

    // 3. Check if password matches using our custom Schema method
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: "Invalid password!" });
    }

    // 4. Generate Token (Day 2 concept integrated into Day 1 flow!)
    const token = generateToken(user);

    res.status(200).json({ 
      success: true, 
      token, 
      message: "Logged in successfully!" 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};