const express = require("express");
const app = express();
const router = express.Router();
const {saveUserData} = require("../controller/userController");
router.post("/",saveUserData);


module.exports = router;