const express = require("express");
const router = express.Router();
const {registerUser, loginUser, profile, adminDashboard} = require("../controllers/authController");
const { protected, authorize } = require('../middleware/authMiddleware');


router.get("/profile", protected, profile);
router.get("/adminDashboard", protected, admin('admin'), adminDashboard);
router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;