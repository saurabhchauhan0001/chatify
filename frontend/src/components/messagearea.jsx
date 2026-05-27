
import dp from "../assets/dp.webp"
import { IoArrowBackOutline } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { setselecteduser } from '../redux/user_slice';
import { RiEmojiStickerLine } from "react-icons/ri";
import { IoSend } from "react-icons/io5";
import { useState,useEffect } from 'react';
import EmojiPicker from 'emoji-picker-react';
import Sendemessage from './sendemessage';
import Recivemessage from './recivemessage';
import axios from 'axios';
import { addmessage, setmessagedata } from '../redux/message_slice';

function Messagearea() {

  let{selecteduser,userdata,socket}=useSelector(state=>state.user)
  let dispatch=useDispatch()
  let [showpicker,setshowpicker]=useState(false)
  let [input,setinput]=useState("")
  let {messagedata}=useSelector(state=>state.message)

  let onemogiclick=(emojidata)=>{
    setinput(prev=>prev+emojidata.emoji)
  }

  useEffect(()=>{
    if(!socket) return

    let handlenewmessage=(mess)=>{
      if(!selecteduser?._id || !userdata?._id) return

      let iscurrentchat=
        (mess.sender===selecteduser._id && mess.receiver===userdata._id) ||
        (mess.sender===userdata._id && mess.receiver===selecteduser._id)

      if(iscurrentchat){
        dispatch(addmessage(mess))
      }
    }

    socket.on("newmessage",handlenewmessage)
    return ()=>socket.off("newmessage",handlenewmessage)
  },[socket,dispatch,selecteduser,userdata])

  let handlemessage=async(e)=>{
    if(e){
      e.preventDefault()
    }

    if(!input.trim()) return

    try{
      let result=await axios.post(`http://localhost:8000/api/send/${selecteduser._id}`,{ message: input },{withCredentials:true})
      dispatch(addmessage(result.data))
      setinput("")
    }catch(error){
      console.log(error)
    }
  }

  return (
    <div  className=' w-[70%]  h-screen border-r-2 bg-[#e8bcf0] relative'>
      {selecteduser && (
        <div className='h-full flex flex-col'>
          <div className='h-[12%] w-full bg-[#ae0eb6] shadow-xl  rounded-b-[30px] 
        flex items-center gap-3'>
          <div  className='cursor-pointer text-white ml-3' onClick={()=>{dispatch(setselecteduser(null))}}><IoArrowBackOutline size={40}/></div>
           <img src={selecteduser? selecteduser.image:dp} className='h-12 w-12 rounded-full shadow-xl cursor-pointer'/>
           <div className='font-semibold text-white'>{selecteduser? selecteduser.name:"user"}</div>
        </div>
<div className='w-full flex-1 overflow-auto pb-3'>
        {messagedata?.map((mess) =>
  mess.sender === userdata._id ? (
    <div key={mess._id} className='w-full mt-3 px-3 flex justify-end'>
          <Sendemessage  message={mess.message}/>
          </div>
  ) : (
    <div key={mess._id} className='w-full mt-3 px-3'>
             <Recivemessage message={mess.message}/>
          </div>
  )
)}
</div>

          {showpicker && (
          <div className='absolute top-67 shadow-lg'>
            <EmojiPicker width={250} height={350} onEmojiClick={onemogiclick}/>
          </div>
        )}

        <div className='h-16 w-full flex justify-center items-center'>
           <form className='bg-[#ae0eb6] h-12 w-[70%] rounded-full shadow-lg flex gap-5'
            onSubmit={handlemessage}>
            <div className='mt-2.5 ml-2.5' onClick={()=> setshowpicker(prev=>!prev)}>
              <RiEmojiStickerLine size={30}/>
            </div>
            <input type="text" placeholder='Message' className='w-full placeholder-white outline-none' 
            onChange={(e)=>setinput(e.target.value)} value={input}/>
            <button type="submit" className='mt-2.5 mr-2.5 cursor-pointer'><IoSend size={25}/></button>
           </form>
        </div>
        </div>
        
      )}
      {!selecteduser && (
        <div className='flex justify-center items-center flex-col h-full w-full'>
          <h1 className='font-bold text-2xl'>Welcome to Chatify</h1>
        <h2 className='font-semibold text-lg'>Chat with Friends !</h2>
        </div>
      )}
      
    </div>
  )
}

export default Messagearea
