import Uploadoncloudinary from "../config/cloudinary.js"
import { User } from "../models/user_model.js"

export let getcurrentuser=async(req,res)=>{
    try{
        let id=req.id
        let user=await User.findOne({_id:id}).select("-password")
        if(!user){
            return res.status(400).json({message:"current user not found"})
        }
        return res.status(200).json(user)
    }catch(error){
        return res.status(500).json({message:"current user error"})
    }
}

export let editprofile=async(req,res)=>{
    try{
        let {name}=req.body
        let image;
        if(req.file){
            image=await Uploadoncloudinary(req.file.path)
        }

        let user=await User.findByIdAndUpdate(req.id,{
            name,
            image
        },{new:true})

        return res.status(200).json(user)
    }catch(error){
        return res.status(500).json({message:"edit profile error"})
    }
}

export let getotherusers=async(req,res)=>{
    try{
        let users = await User.find({ _id: { $ne: req.id } }).select("-password")
        return res.status(200).json(users)
    }catch(error){
        return res.status(500).json({message:"get other users error"})
    }
}

