import mongoose from "mongoose";

let messageschema= new mongoose.Schema({
    sender:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    receiver:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    message:{
        type:String,
        default:""
    },
    // image:{
    //     type:String,
    //      default:""
    // }
},{timestamps:true})

export let Message=mongoose.model("Message",messageschema)