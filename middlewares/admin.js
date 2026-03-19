const jwt = require("jsonwebtoken");
const {JWT_ADMIN_PASSWORD} = require("../config");


function adminmiddleware(req,res,next){
    const token = req.headers.token;
    const decoded = jwt.verify(token,JWT_ADMIN_PASSWORD);
    if(decoded){
        req.userid = decoded.id;
        next()
    }
    else{
        res.status(403).json({
            message:"you have not signed in "
        })
    }
}

module.exports = {
    adminmiddleware:adminmiddleware
}