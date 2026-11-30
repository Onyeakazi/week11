const express = require("express");
const router = express.Router();
const {reqisterUser, loginUser, registerUser} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;