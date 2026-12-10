const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

// Protect the profile route. ANYONE logged in can access.
router.get('/me', protect, getMe);

// Example of Admin-only route
router.get('/admin-dashboard', protect, authorize('admin'), (req, res) => {
  res.status(200).json({ data: "Welcome to the secret admin control panel." });
});

module.exports = router;