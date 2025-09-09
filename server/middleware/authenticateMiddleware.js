const jwt=require('jsonwebtoken');
require('dotenv').config();
exports.verifyAdmin = (req,res,next)=>{
    const authHeader=req.headers["authorization"];
    if(!authHeader) return res.status(401).send({status:false,message:"Authorisation failed"});
    const tokendata=jwt.decode(authHeader,process.env.JWT_SECRET);
    console.log(tokendata);
    if(tokendata.role!=='admin'){
        return res.status(403).send({status:false,message:"Access denied"});
    }
    next();
}

