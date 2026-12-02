const mongoose = require("mongoose");

const connectDB = () => {
    try{
        const conn = mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connectecd Successfully");
    }catch(error){
        consoloe.log("Mongodb failed to connect.");
    }
}

module.exports = connectDB;