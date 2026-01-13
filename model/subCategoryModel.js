const mongoose = require("mongoose");
const subCategorySchema = new mongoose.Schema({
    sub_category_name :{
        type:String,
        required:true,
        default:null
    },
    categoryId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"categoryModel",
        required:true
    },
    sub_category_slug:{
        type:String,
        required:true,
        default:null
    },
    date:{
        type:Date,
        default:Date.now
    },
})

const subCategoryModel = mongoose.model("subCategoryModel",subCategorySchema);
module.exports = subCategoryModel;