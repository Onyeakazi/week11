const { protect, authorize } = require('../middleware/authMiddleware');

// Protect ensures they are logged in. Authorize ensures they are an admin.
router.delete('/users/:id', protect, authorize('admin'), deleteUser);