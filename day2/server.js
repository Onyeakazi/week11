require("dotenv").config();
const express = require('express');
const userRoute = require("./routes/userRoute");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());
app.use("/api/users", userRoute);

connectDB();

app.listen(process.env.PORT, ()=> {
    console.log("Server running on port" + process.env.PORT)
})