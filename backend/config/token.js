import jwt from "jsonwebtoken"

export let generatetoken=async(id)=>{
    let token =await jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"7d"})
    return token
}