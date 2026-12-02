const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protected = async (req, res, next) => {
    let token;

    if(req.headers.authorizaation && req.headers.authorizaation.startsWith("Bearer")){
        token = req.headers.authorizaation.split(' ')[1]
    }   

    if(!token){
        return res.status(401).json({success: true, message: "Not authorized, token not found!"});
    }

    try{
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decode.id).select('-password');
        next();
    }catch(err){
        res.status(401).json({success: false, error: "Not authorized!"})
    }
}

exports.admin  = (...roles) => {
    return (req, res, next) => {
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                success: false,
                error: `User role '${req.user.role}' is not authorized to access this route` 
            })
        }
        next();
    }
}