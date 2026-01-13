const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB(url){
    try {
        await mongoose.connect(url);
        console.log("Database connection successfully!");
    } catch (err) {
        console.log(`Server Error ${err}`);
    }
}
const url = process.env.dbUrl;
connectDB(url);
module.exports = connectDB;