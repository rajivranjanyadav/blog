const express = require("express");
const app = express();
const router = express.Router();
const {createCategory,editCategory} = require("./../controller/categoryController");
router.post("/",createCategory);
router.put("/:categoryId",editCategory);


module.exports = router;