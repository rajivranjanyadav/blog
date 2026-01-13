const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        default: null
    },
    email: {
        type: String,
        default: null
    },
    phone: {
        type: String,
        default: null
    },
    message: {
        type: String,
        default: null
    },
    date:{
        type:Date,
        default :Date.now
    },
});
const userModel = mongoose.model("userModel", userSchema);
module.exports = userModel;
