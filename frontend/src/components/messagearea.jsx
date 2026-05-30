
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

function Messagearea({ setSidebarOpen }) {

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
    <div className='w-full md:w-[70%] h-screen border-r-2 bg-[#e8bcf0] relative flex flex-col'>
      {!selecteduser ? (
        <div className='h-full flex items-center justify-center'>
          <div className='text-center text-gray-500'>
            <p className='text-lg md:text-2xl font-semibold'>Select a user to start chatting</p>
          </div>
        </div>
      ) : (
        <div className='h-full flex flex-col'>
          <div className='h-[12%] md:h-[10%] w-full bg-[#ae0eb6] shadow-xl rounded-b-[30px] flex items-center gap-3 px-3 md:px-0'>
            <button onClick={() => {
              dispatch(setselecteduser(null))
              setSidebarOpen?.(true)
            }} className='md:hidden text-white'>
              <IoArrowBackOutline size={28}/>
            </button>
            <img src={selecteduser?.image || dp} className='h-10 w-10 md:h-12 md:w-12 rounded-full shadow-xl cursor-pointer flex-shrink-0'/>
            <div className='font-semibold text-white text-sm md:text-base truncate'>{selecteduser?.name || "user"}</div>
          </div>
          <div className='w-full flex-1 overflow-y-auto pb-2 md:pb-3'>
            {messagedata?.map((mess) =>
      mess.sender === userdata._id ? (
        <div key={mess._id} className='w-full mt-2 md:mt-3 px-2 md:px-3 flex justify-end'>
              <Sendemessage message={mess.message}/>
              </div>
      ) : (
        <div key={mess._id} className='w-full mt-2 md:mt-3 px-2 md:px-3'>
                 <Recivemessage message={mess.message}/>
              </div>
      )
    )}
          </div>
          <div className='h-auto md:h-[15%] w-full bg-[#be2ed6] shadow-2xl rounded-t-[30px] flex items-center gap-2 px-2 md:px-4 py-2 md:py-3'>
            {showpicker && <div className='absolute bottom-20 md:bottom-24 left-0 md:left-auto'><EmojiPicker onEmojiClick={onemogiclick}/></div>}
            <button className='h-8 w-8 md:h-10 md:w-10 rounded-full bg-white shadow-xl flex justify-center items-center cursor-pointer flex-shrink-0' 
            onClick={()=>setshowpicker(prev=>!prev)}>
              <RiEmojiStickerLine size={18} md:size={20}/>
            </button>
            <input 
              type="text" 
              placeholder='type message...' 
              className='flex-1 bg-white shadow-xl rounded-full pl-3 h-8 md:h-10 text-sm md:text-base border-none focus:outline-none'
              value={input}
              onChange={(e)=>setinput(e.target.value)}
              onKeyPress={(e)=>e.key==='Enter' && handlemessage()}
            />
            <button className='h-8 w-8 md:h-10 md:w-10 rounded-full bg-white shadow-xl flex justify-center items-center cursor-pointer flex-shrink-0' 
            onClick={handlemessage}>
              <IoSend size={18} className='text-[#be2ed6]' md:size={20}/>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Messagearea
