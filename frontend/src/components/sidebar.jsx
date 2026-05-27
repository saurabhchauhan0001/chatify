import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import dp from "../assets/dp.webp"
import { IoMdSearch } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import axios from 'axios';
import { setotherusers, setselecteduser, setuserdata } from '../redux/user_slice';
import { useNavigate } from 'react-router-dom';
import { IoArrowBackCircleOutline } from "react-icons/io5";

function Sidebar() {
    let {userdata,otherusers}=useSelector(state=>state.user)
    let [search,setsearch]=useState(false)
    let dispatch=useDispatch()
    let navigate= useNavigate()

    let handlwlogout=async()=>{
        try{
            let result=await axios.get("http://localhost:8000/api/logout",{withCredentials:true})
            dispatch(setuserdata(null))
            dispatch(setotherusers(null))
            navigate("/signin")
        } catch(error){
            console.log(error)
        }
    }
  return (
    <div className='h-screen w-[30%] border-r bg-[#e8bcf0] border-gray-400 '>
       <div className='h-[35%] w-full bg-[#be2ed6] shadow-xl  rounded-b-[90px] 
        flex justify-center  flex-col gap-3'>
        <h1 className="ml-4 font-bold text-[20px]">chatify</h1>
        <div className="ml-4 flex gap-65 font-semibold text-white text-[25px]">
            <div>Hi , {userdata?.name || "user"}</div>
            <img src={userdata?.image || dp} className='h-10 w-10 rounded-full shadow-xl cursor-pointer ' onClick={()=>{navigate("/profile")}}/>
        </div>
        <div className='ml-4 flex gap-3'>
            {!search && (<div className='h-10 w-10 rounded-full bg-white shadow-xl 
            flex justify-center items-center cursor-pointer' onClick={()=>setsearch(true)}>
                <IoMdSearch size="25"/>
            </div>)}
            {search && (<form className='flex relative'>
                {/* <div className='h-[40px] w-[40px] rounded-full bg-white shadow-xl flex justify-center items-center'>
                <IoMdSearch size="25"/>
            </div> */}
            <input type="text" placeholder='search users...' className='bg-white shadow-xl rounded-2xl pl-2 h-10 w-70'/>
            <div className='h-10 w-10 rounded-full bg-white absolute right-2 shadow-xl
            flex justify-center items-center cursor-pointer ' onClick={()=>setsearch(false)}>
                <RxCross2 size={20}/>
            </div>
            </form>)}
            {!search && (
            <div className='flex justify-center items-center gap-2'>
             {otherusers?.map((user)=>(
                        <img src={user.image || dp} className='h-10 w-10 cursor-pointer rounded-full shadow-xl '/>
                
                ))}
        </div>
        )}
        </div>
       </div>

        <div className='flex  ml-3 flex-col gap-4 mt-5 mr-3 h-[65%] '>
             {otherusers?.map((user)=>(
                <div className='flex bg-white rounded-full gap-2 shadow-xl  hover:bg-blue-300 cursor-pointer ' 
                onClick={()=>{dispatch(setselecteduser(user))}}>
                     <img src={user.image || dp} className='h-12 w-12 cursor-pointer rounded-full '/>
                     <h1 className='font-semibold text-black mt-2.5'>{user.name || user.username}</h1>
                </div>
                       
                        
                ))}
        </div>

       <div className='h-10 w-10 rounded-full cursor-pointer bg-[#be2ed6] flex justify-center 
       absolute items-center bottom-4 left-4' 
       onClick={handlwlogout}>
        <IoArrowBackCircleOutline size={25}/>
       </div>

       
    </div>
  )
}

export default Sidebar
