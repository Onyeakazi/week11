const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  let token;

  // 1. Check if token exists in the Headers (Format: "Bearer eyJhbGci...")
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1]; // Extract token
  }

  // 2. If no token, block access
  if (!token) {
    return res.status(401).json({ success: false, error: "Not authorized, no token" });
  }

  try {
    // 3. Verify Token using the Secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Find the user in DB and attach it to req.user (excluding password)
    req.user = await User.findById(decoded.id).select('-password');
    
    next(); // Pass control to the route controller
  } catch (error) {
    // Token is expired, fake, or tampered with
    res.status(401).json({ success: false, error: "Not authorized, token failed" });
  }
};

// Must be called AFTER the 'protect' middleware so req.user exists
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        error: `User role '${req.user.role}' is not authorized to access this route` 
      });
    }
    next();
  };
};