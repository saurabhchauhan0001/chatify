import jwt from "jsonwebtoken"

let isauth=async(req,res,next)=>{
    try{
        let token=req.cookies.token
        if(!token){
            return res.status(400).json({message:"token is not found"})
        }
        
        let verrifytoken= await jwt.verify(token,process.env.JWT_SECRET)
        // console.log(verrifytoken)
        req.id=verrifytoken.id
        next()
    }catch(error){
        return res.status(500).json({message:"isauth error"})
    }
}
export default isauth