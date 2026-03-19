const {Router} = require("express");
const adminrouter = Router();
const {adminmodel ,coursemodel } = require("../db");
const jwt = require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD} = require("../config");
const { adminmiddleware } = require("../middlewares/admin");

adminrouter.post("/signup",async function(req,res){
    const {email,password,firstname,lastname} = req.body;

    await adminmodel.create({
        email:email,
        password:password,
        firstname:firstname,
        lastname:lastname
    })
    res.json({
        message:"signup"
    });

})
adminrouter.post("/signin",async function(req,res){
       const {email,password} = req.body;

    const admin = await adminmodel.findOne({
        email:email,
        password:password
    })

    if(admin){
        const token = jwt.sign({
            id:admin._id
        },JWT_ADMIN_PASSWORD);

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
adminrouter.post("/course", adminmiddleware,async function(req,res){
    const adminid = req.userid;

    const {title ,description ,imageurl , price,courseid} = req.body;

    const course = await coursemodel.create({
        title:title,
        description:description,
        imageurl:imageurl,
        price:price,
        creatorid:adminid
    })
    res.json({
        message:"course created",
        courseid:course._id
    });
})
adminrouter.put("/course",adminmiddleware,async function(req,res){
    const adminid = req.userid;

    const {title ,description ,imageurl , price, courseid} = req.body;

    const course= await coursemodel.updateOne({
        _id:courseid,
        creatorid:adminid
    },
        {
        title:title,
        description:description,
        imageurl:imageurl,
        price:price,
    })
    res.json({
        message:"course created",
        courseid:course._id
    });
})
adminrouter.get("/course/bulk",adminmiddleware,async function(req,res){
    const adminid = req.userid;
    const courses = await coursemodel.find({
        creatorid:adminid
    })
    res.json({
        message:"course updated",
        courses
    });
})

module.exports = {
    adminrouter:adminrouter
}