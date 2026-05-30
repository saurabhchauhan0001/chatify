import { generatetoken } from "../config/token.js"
import { User } from "../models/user_model.js"
import bcrypt from "bcryptjs"

export let signup=async(req,res)=>{
    try{
        let{username,email,password}=req.body

          if(!username || !email || !password){
            return res.status(400).json({message:"Please provide username, email and password"})
          }

          if(password.length < 6){
            return res.status(400).json({message:"Password must be at least 6 characters"})
          }

          let existinguser1=await User.findOne({email})
          if(existinguser1){
            return res.status(400).json({message:"This email already exists"})
          }

           let existinguser2=await User.findOne({username})
          if(existinguser2){
            return res.status(400).json({message:"This username already exists"})
          }

          let hashpassword=await bcrypt.hash(password,10)

          let user=await User.create({
            username,
            email,
            password:hashpassword
          })

          let token= await generatetoken(user._id)
          
          res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV =="production",
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        })

          return res.status(200).json(user)
    }catch(error){
      return res.status(500).json({message:`signup error ${error}`})
    }
}
export let signin=async(req,res)=>{
  try{
        let{email,password}=req.body

          if(!email || !password){
            return res.status(400).json({message:"Please provide email and password"})
          }

          let existinguser=await User.findOne({email})
          if(!existinguser){
            return res.status(400).json({message:"User does not exist"})
          }

          let match= await bcrypt.compare(password,existinguser.password)
          if(!match){
            return res.status(400).json({message:"password is in correct"})
          }

          let token= await generatetoken(existinguser._id)
          
          res.cookie("token",token,{
            httpOnly:true,
            secure:process.env.NODE_ENV =="production",
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        })

          return res.status(200).json(existinguser)
    }catch(error){
      return res.status(500).json({message:`signup error ${error}`})
    }
}
export let logout=async(req,res)=>{
  try{
    res.clearCookie("token")
    return res.status(200).json({message:"logout successfully"})
  }catch(error){
    return res.status(500).json({message:`logout error ${error}`})
  }
}