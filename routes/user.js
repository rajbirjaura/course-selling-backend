const {Router} = require("express");
const userrouter = Router();
const {usermodel} = require("../db");
const {purchasemodel} = require("../db");
const {coursemodel} = require("../db");
const {usermiddleware} = require("../middlewares/user");
const jwt = require("jsonwebtoken");
const {JWT_USER_PASSWORD} = require("../config");

userrouter.post("/signup" ,async function(req,res){

    const {email,password,firstname,lastname} = req.body;

    await usermodel.create({
        email:email,
        password:password,
        firstname:firstname,
        lastname:lastname
    })
    res.json({
        message:"signup"
    });
    
})
userrouter.post("/signin" ,async function(req,res){
    const {email,password} = req.body;

    const user = await usermodel.findOne({
        email:email,
        password:password
    })

    if(user){
        const token = jwt.sign({
            id:user._id
        },JWT_USER_PASSWORD);

    res.json({
        token:token
    });
}
else{
    res.status(403).json({
        message:"incorrect credentials"
    })
}
})
userrouter.get("/purchases" ,usermiddleware,async function(req,res){
    const userid = req.userid;

    const purchases = await purchasemodel.find({
        userid
    });
    // Get all purchased course IDs
let purchasedCourseIds = [];

for (let i = 0; i < purchases.length; i++) {
  purchasedCourseIds.push(purchases[i].courseid);   // make sure field name matches schema
}

// Fetch full course details using those IDs
const coursesData = await coursemodel.find({
  _id: { $in: purchasedCourseIds }
});



    res.json({
        purchases,
        coursesData
    });
})

module.exports = {
    userrouter:userrouter
}