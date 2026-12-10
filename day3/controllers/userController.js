const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '30d' });
};

// @route   POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ error: "Email taken" });

    const user = await User.create({ name, email, password, role });
    
    res.status(201).json({ success: true, token: generateToken(user._id) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// @route   POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing fields" });

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ error: "Invalid Password" });
    }

    res.status(200).json({ success: true, token: generateToken(user._id) });
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
};

// @route   GET /api/auth/me (Protected Route)
exports.getMe = async (req, res) => {
  // req.user is supplied by the protect middleware
  res.status(200).json({ success: true, data: req.user });
};