// import Uploadoncloudinary from "../config/cloudinary.js"
import { Conversation } from "../models/conversation_model.js"
import { Message } from "../models/message_model.js"
import { getreceiversocketid, io } from "../socket/socket.js"

// export let sendmessage=async(req,res)=>{
//     try{
//         let sender=req.id 
//         let {receiver}=req.params
//         let {message}=req.body

//         // let image;
//         // if(req.file){
//         //     image=await Uploadoncloudinary(req.file.path)
//         // }

//         let conversation=await Conversation.findOne({
//             participants:{$all:[sender,receiver]}
//         })

//         let newmessage=await Message.create({
//             sender,receiver,message
//         })

//         if(!conversation){
//             conversation=await Conversation.create({
//                 participants:[sender,receiver],
//                 messages:[message._id]
//             })
//         }else{
//             conversation.messages.push(message._id)
//             await conversation.save()
//         }

//         return res.status(200).json(newmessage)
//     }catch(error){
//         return res.status(200).json({message:`send message error ${error}`})
//     }
// }

export let sendmessage = async (req, res) => {
    try {
        let sender = req.id
        let { receiver } = req.params
        let { message } = req.body

        let conversation = await Conversation.findOne({
            participants: { $all: [sender, receiver] }
        })

        let newmessage = await Message.create({
            sender, receiver, message
        })

        if (!conversation) {
            conversation = await Conversation.create({
                participants: [sender, receiver],
                messages: [newmessage._id]
            })
        } else {
            conversation.messages.push(newmessage._id)
            await conversation.save()
        }

        let receiversocketid=getreceiversocketid(receiver)

        if(receiversocketid){
            io.to(receiversocketid).emit("newmessage",newmessage)
        }

        return res.status(200).json(newmessage)
    } catch (error) {
        return res.status(500).json({ message: `send message error ${error}` })
    }
}

export let getmessages=async(req,res)=>{
    try{
        let sender=req.id 
        let {receiver}=req.params
        
        let conversation=await Conversation.findOne({
             participants:{$all:[sender,receiver]}
        }).populate("messages")
        if(!conversation){
            return res.status(200).json([])
        }

        return res.status(200).json(conversation?.messages)
    }catch(error){
         return res.status(500).json({message:"get message error"})
    }
}
