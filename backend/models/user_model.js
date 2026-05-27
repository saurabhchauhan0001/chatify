import mongoose from "mongoose";

let userschema=new mongoose.Schema({
    name:{
        type:String
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    image:{
        type:String,
        default:""
    }
},{timestamps:true})

 export let User=mongoose.model("User",userschema)