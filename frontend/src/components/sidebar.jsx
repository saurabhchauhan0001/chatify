import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import dp from "../assets/dp.webp"
import { IoMdSearch } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { HiXMark } from "react-icons/hi2";
import axios from 'axios';
import { setotherusers, setselecteduser, setuserdata } from '../redux/user_slice';
import { useNavigate } from 'react-router-dom';
import { IoArrowBackCircleOutline } from "react-icons/io5";

function Sidebar({ setSidebarOpen }) {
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
    <div className='h-screen w-full md:w-[30%] border-r bg-[#e8bcf0] border-gray-400 flex flex-col relative'>
       <div className='h-1/3 md:h-[35%] w-full bg-[#be2ed6] shadow-xl rounded-b-[90px] flex justify-center flex-col gap-2 md:gap-3 relative'>
        <div className='absolute top-3 right-3 md:hidden'>
          <button onClick={() => setSidebarOpen(false)} className='text-white'>
            <HiXMark size={24} />
          </button>
        </div>
        <h1 className="ml-4 font-bold text-lg md:text-[20px]">chatify</h1>
        <div className="ml-4 flex justify-between items-center font-semibold text-white text-sm md:text-[25px] pr-4">
            <div className='truncate'>Hi, {userdata?.name || "user"}</div>
            <img src={userdata?.image || dp} className='h-8 w-8 md:h-10 md:w-10 rounded-full shadow-xl cursor-pointer flex-shrink-0' onClick={()=>{
              setSidebarOpen(false)
              navigate("/profile")
            }}/>
        </div>
        <div className='ml-4 flex gap-3'>
            {!search && (<div className='h-10 w-10 rounded-full bg-white shadow-xl flex justify-center items-center cursor-pointer' onClick={()=>setsearch(true)}>
                <IoMdSearch size="20" md:size="25"/>
            </div>)}
            {search && (<form className='flex relative flex-1 mr-4'>
            <input type="text" placeholder='search users...' className='bg-white shadow-xl rounded-2xl pl-2 h-10 flex-1 text-sm'/>
            <div className='h-10 w-10 rounded-full bg-white absolute right-0 shadow-xl flex justify-center items-center cursor-pointer' onClick={()=>setsearch(false)}>
                <RxCross2 size={16}/>
            </div>
            </form>)}
            {!search && (
            <div className='flex justify-start items-center gap-2 overflow-x-auto'>
             {otherusers?.slice(0, 4).map((user, idx)=>(
                        <img key={idx} src={user.image || dp} className='h-8 w-8 md:h-10 md:w-10 cursor-pointer rounded-full shadow-xl flex-shrink-0'/>
                ))} 
        </div>
        )}
        </div>
       </div>

        <div className='flex flex-col gap-2 md:gap-4 mt-3 md:mt-5 mr-2 md:mr-3 ml-2 md:ml-3 flex-1 overflow-y-auto pb-16 md:pb-0'>
             {otherusers?.map((user, idx)=>(
                <div key={idx} className='flex bg-white rounded-full gap-2 shadow-xl hover:bg-blue-300 cursor-pointer p-1 md:p-0' 
                onClick={()=>{
                  dispatch(setselecteduser(user))
                  setSidebarOpen(false)
                }}>
                     <img src={user.image || dp} className='h-10 w-10 md:h-12 md:w-12 cursor-pointer rounded-full flex-shrink-0'/>
                     <h1 className='font-semibold text-black mt-2 text-sm md:text-base truncate'>{user.name || user.username}</h1>
                </div>
                       
                        
                ))}
        </div>

       <div className='absolute bottom-4 left-4 md:bottom-4 md:left-4' > 
         <button className='h-10 w-10 rounded-full cursor-pointer bg-[#be2ed6] flex justify-center items-center hover:bg-[#a0228a] transition' 
         onClick={handlwlogout}>
          <IoArrowBackCircleOutline size={20} className='text-white'/>
         </button>
       </div>

       
    </div>
  )
}

export default Sidebar
