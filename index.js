const express = require("express");
const app = express();
const mongoDb = require("./config/connect");
require("dotenv").config();
const cors = require("cors");
app.use(cors());
app.use(express.json());
const categoryRouter = require("./router/categoryRoute");
const subCategoryRoute = require("./router/subCategoryRoute");
const userRouter = require("./router/userRouter");
app.use("/category", categoryRouter);
app.use("/sub-category", subCategoryRoute);
app.use("/user", userRouter);

const port = process.env.port;
app.listen(port, () => {
  console.log(`Listing on port ${port}`);
});
