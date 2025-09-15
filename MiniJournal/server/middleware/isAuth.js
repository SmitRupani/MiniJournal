import jwt from "jsonwebtoken"

export const isAuth = async(req,res , next)=>{
    try{
        const token = req.cookies.token;
        if(!token) return res.status(404).json({message:"token not found"});
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next(); // middleware doesn't move to controller without next
    }catch(err){
        return res.status(401).json({message:"Token couldn't be verified"});
    }
}