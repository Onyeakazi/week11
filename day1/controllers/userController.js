const User = require('../models/User');

exports.register = async (req, res) => {
    try{
        const {name, email, password} = req.body;
        const userExist = await User.find({ email });
        
        if(userExist){
            return res.status(401).json({success: false, message: "Email alread in use!"});
        }

        const user = await User.create({ name, email, password});

        res.status(201).json({success: true, message: "User created successfully!"});
    }catch (error){
        res.status(400).json({success: false, error: error.message});
    }
}

exports.login = async (req, res) => {
    try{
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(401).json({success: false, message: "Fill all fields!"});
        }
        
        const user = await User.find({ email });
        if(!user){
            return res.status(401).json({success: false, message: "User not found, create an account."});
        }

        res.status(201).json({success: true, message: "Login successfully!"});
    }catch (error){
        res.status(400).json({success: false, error: error.message});
    }
}