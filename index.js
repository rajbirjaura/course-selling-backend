const express = require("express");
const app = express();
const {userrouter} = require("./routes/user")
const {courserouter} = require("./routes/course")
const {adminrouter} = require("./routes/admin")
require("dotenv").config()      //used to import dot env
const mongoose = require("mongoose");

app.use(express.json())
app.use("/api/v1/user",userrouter);
app.use("/api/v1/admin",adminrouter);
app.use("/api/v1/course",courserouter);


async function main() {
    await mongoose.connect(process.env.MONGO_URI)           //we used dotenv to put that data into .env file
    app.listen(process.env.PORT)
  }
  main()