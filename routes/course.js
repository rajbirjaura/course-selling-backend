const {Router} = require("express");
const courserouter = Router();
const {coursemodel} = require("../db");
const {purchasemodel} = require("../db");
const{usermiddleware} = require("../middlewares/user")


courserouter.post("/purchase" ,usermiddleware,async function(req,res){
    const userid = req.userid;
    const courseid = req.body.courseid;

    await purchasemodel.create({
        userid,
        courseid
    });

    res.json({
        message:"you have successfully bought the course"
    });
})
courserouter.get("/preview" ,async function(req,res){     //this end point doest need to be authenticated 
    const courses = await coursemodel.find({});
    res.json({
        courses
    });
})

module.exports = {
    courserouter:courserouter
}