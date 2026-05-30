import React from 'react'
import dp from "../assets/dp.webp"
import { MdOutlinePhotoCamera } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { IoArrowBackOutline } from "react-icons/io5";
import { useState } from 'react';
import { useRef } from 'react';
import axios from 'axios';
import { setuserdata } from '../redux/user_slice';

function Profile() {
  let {userdata}=useSelector(state=>state.user)
  let [saving,setsaving]=useState(false)
  let navigate=useNavigate()
  let [name,setname]=useState(userdata.name || "")
  let [frontendimage,setfrontendimage]=useState(userdata.image || dp)
  let [backendimage,setbackendimage]=useState(null)
  let image=useRef()
  let dispatch=useDispatch()

  let handleimage=(e)=>{
    let file=e.target.files[0]
    setbackendimage(file)
    setfrontendimage(URL.createObjectURL(file))
  }

  let handleprofile=async(e)=>{
    e.preventDefault()
    setsaving(true)
    try{
      let formdata=new FormData()
      formdata.append("name",name)
      if(backendimage){
        formdata.append("image",backendimage)
      }
      let result=await axios.put("http://localhost:8000/api/editprofile",formdata,{withCredentials:true})
      dispatch(setuserdata(result.data))
      navigate("/")
      setsaving(false)
      }catch(error){
        console.log(error)
      }
  }

  return (
    <div className='bg-[#e8bcf0] min-h-screen w-full flex justify-center items-center flex-col gap-4 md:gap-5 p-4 md:p-0 relative'>
      <button onClick={()=>navigate("/")} className='cursor-pointer absolute left-4 top-4 text-gray-700 hover:text-gray-900 transition'><IoArrowBackOutline size={32}/></button>
      <div className='relative h-32 w-32 md:h-40 md:w-40 mt-10 md:mt-0' onClick={()=>{image.current.click()}}>
        <div className='absolute bottom-0 right-0 bg-[#be2ed6] rounded-full h-8 w-8 md:h-10 md:w-10 flex justify-center items-center shadow-xl cursor-pointer hover:bg-[#a0228a] transition'>
          <MdOutlinePhotoCamera size={18} className='text-white' />
        </div>
        <img src={frontendimage} className='h-full w-full rounded-full border-3 border-[#be2ed6] shadow-xl'/>
      </div>
      <form className='flex justify-center items-center flex-col gap-4 w-full max-w-sm' onSubmit={handleprofile}>
        <input type="file" accept='image/*' ref={image} hidden onChange={handleimage}/>
        <input placeholder='name' type="text" className='w-full px-3 border-2 border-[#be2ed6] bg-white rounded-md py-2 shadow-xl text-sm md:text-base'
         onChange={(e)=>{setname(e.target.value)}} value={name}/>
        <input value={userdata.username} type='text' readOnly className='w-full px-3 border-2 text-gray-500 border-[#be2ed6] bg-white rounded-md py-2 shadow-xl text-sm md:text-base cursor-not-allowed'/>
        <input value={userdata.email} type="email" readOnly className='w-full px-3 border-2 text-gray-500 border-[#be2ed6] bg-white rounded-md py-2 shadow-xl text-sm md:text-base cursor-not-allowed'/>
        <button className='h-10 w-full md:w-32 rounded-xl text-center bg-[#be2ed6] shadow-xl cursor-pointer font-bold text-white text-sm md:text-base hover:bg-[#a0228a] transition' type='submit'>{saving? "saving...":"save profile"}</button>
      </form>
    </div>
  )
}

export default Profile
