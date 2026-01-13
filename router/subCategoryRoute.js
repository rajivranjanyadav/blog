const express = require("express");
const app = express();
const router = express.Router();
const {getAllSubCategory,createSubCategory} = require("../controller/subCategoryController");
router.get("/",getAllSubCategory);
router.post("/",createSubCategory);
// router.put("/:subCatId",updateSubCategory);




module.exports = router;