const slugForMatter = require("./../helper/slugFormatter");
const subCategoryModel = require("../model/subCategoryModel");
const categoryModel = require("../model/categoryModel");

// async function getAllSubCategory(req,res){
//     try {
//         const subCategoryList = await subCategoryModel.find();
//         if(subCategoryList.length==0){
//            return res.status(400).json({status:0,message:"No sub sategory available."});
//         }
//      return   res.status(200).json({status:1,data:subCategoryList.map(await categoryModel.findById(subCategoryList.categoryId))});
//     } catch (err) {
//       return  res.status(500).json(`server error ${err}`);
//     } 
// };
async function getAllSubCategory(req, res) {
    try {
        const data = await subCategoryModel.aggregate([
            {
                $lookup: {
                    from: "categorymodel", // MongoDB collection name
                    localField: "categoryId",
                    foreignField: "_id",
                    as: "categoryModel"
                }
            },
            {
                $unwind: "$categoryModel"
            },
            {
                $project: {
                    sub_category_name: 1,
                    sub_category_slug: 1,
                    date: 1,
                    category_name: "$categoryModel.category_name"
                }
            }
        ]);

        if (data.length === 0) {
            return res.status(404).json({
                status: 0,
                message: "No sub category available"
            });
        }

        return res.status(200).json({
            status: 1,
            data
        });

    } catch (err) {
        return res.status(500).json({
            status: 0,
            message: err.message
        });
    }
}

async function createSubCategory(req,res){
    const data = req.body;
    try {
        const sub_category_name = data.sub_category_name;
        const categoryId = data.categoryId;
        const sub_category_slug = slugForMatter(data.sub_category_name);
        const checkSlug = await subCategoryModel.findOne({sub_category_slug});
        if(checkSlug){
            return res.status(500).json({status:0,message:"Sub Category Already exists"});
        }
        const newSubCategory = new subCategoryModel({sub_category_name,sub_category_slug,categoryId});
        const saveSubCategory = await newSubCategory.save();
        if(saveSubCategory){
           return res.status(200).json({status:1,message:"sub category save successfully."});
        }else{
            return res.status(400).json({status:0,message:"Please try again."});
        }
    } catch (err) {
      return  res.status(500).json(`server error ${err}`);
    } 
};


module.exports = {getAllSubCategory,createSubCategory};