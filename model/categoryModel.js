const mongoose = require("mongoose");
const categorySchema = new mongoose.Schema({
    categoryName: {
        type: String,
        required:true,
        default: null
    },
    categorySlug: {
        type: String,
        default: null
    },
    date:{
        type:Date,
        default :Date.now
    },
});
const categoryModel = mongoose.model("categoryModel", categorySchema);
module.exports = categoryModel;
