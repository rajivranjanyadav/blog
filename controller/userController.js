const userModel = require("../model/userModel");

async function saveUserData(req, res) {
    const data = req.body;
    try {

        const newuser = new userModel(data);
        const savedUser = await newuser.save();
        if(!savedUser){
          return  res.status(500).json({status:0,message:"Please try again"});
        }else{
          return  res.status(200).json({status:1,message:"User save successfully."});    
        }
    } catch (err) {
        res.status(500).json("server err".err); 
    }

  res.status(200).send(categoryData);
}
// async function editCategory(req, res) {
//   const categoryId = req.params.categoryId;
//   const categoryUpdateData = req.body;
//   try {
//     const categoryData = await categoryModel.findById(categoryId);
//     if (!categoryData) {
//       return res.status(404).json({
//         status: 0,
//         message: "Category not found"
//       });
//     }
//     const categorySlug = slugForMatter(categoryUpdateData.categoryName);
//     const checkSlug = await categoryModel.findOne({categorySlug: categorySlug,_id: { $ne: categoryId }});
//     if (checkSlug) {
//       return res.status(409).json({
//         status: 0,
//         message: "Category already exists"
//       });
//     }

//     categoryUpdateData.categorySlug = categorySlug;
//     const categoryUpdated = await categoryModel.findByIdAndUpdate(categoryId,categoryUpdateData,
//       { new: true, runValidators: true }
//     );

//     return res.status(200).json({
//       status: 1,
//       message: "Category updated successfully",
//       data: categoryUpdated
//     });

//   } catch (err) {
//     return res.status(500).json({
//       status: 0,
//       message: "Server Error",
//       error: err.message
//     });
//   }
// }

module.exports = {
  saveUserData
};
