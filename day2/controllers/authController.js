const User = require("../models/User");
const jwt = require("jsonwebtoken");

const genToken = (user) => {
    jwt.sign(
        {userId: user._id, role: user.role},
        process.env.JWT_SECRET,
        {expiresIn: process.env.JWT_EXPIRE || "1d"}
    )
}

exports.registerUser = async (req, res) => {
    try{
        const {username, password, email, role} = req.body;

        const userExist = await User.findOne({email});
        if(userExist){
            return res.status(400).json({success: false, error: "User already exist!"});
        }

        const user = await User.create({username, password, email, role});

        const token = genToken(user);

        res.status(201).json({success: true, message: "User created successfully", token});
    }catch(error){
        res.status(500).json({success: false, error: error.message});
    }
}

exports.loginUser = async (req, res) => {
    try{
        const {password, email} = req.body;

        if(!email || !password){
            return res.status(401).json({success: false, error: "Please fill the field"});
        }

        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({success: false, error: "User not found"});
        }

        const isMatch = await user.comparePassword(password);
        if(!isMatch){
            return res.status(404).json({success: false, error: "Incorrect password!"});
        }

        const token = genToken(user);

        res.status(201).json({success: true, message: "User Log in successfully", token});
    }catch(error){
        res.status(500).json({success: false, error: error.message});
    }
}

exports.profile = (req, res) => {
    res.status(201).json({success: true, message: "Welcome to your profile page."})
}

exports.adminDashboard = (req, res) => {
    res.status(201).json({success: true, message: "Welcome to the Admin Dashboard."})
}