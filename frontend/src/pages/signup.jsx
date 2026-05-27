import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"
import axios from "axios"
import { useDispatch } from 'react-redux'
import { setuserdata } from '../redux/user_slice.js'

function Signup() {
  let navigate=useNavigate()
  let [username,setusername]=useState("")
  let [email,setemail]=useState("")
  let[password,setpassword]=useState("")
  let[showpassword,setshowpassword]=useState(false)
  let[loading,setloading]=useState(false)
  let[err,seterr]=useState("")
  let dispatch=useDispatch()

  let submithandler=async(e)=>{
    setloading(true)
    e.preventDefault()
    try{
      let result=await axios.post("http://localhost:8000/api/signup",{
        username,
        email,
        password
      },{withCredentials:true})
      dispatch(setuserdata(result.data))
      setemail("")
      setpassword("")
      setusername("")
      setloading(false)
      seterr("")
    }catch(error){
      console.log(error.response.data.message)
      seterr(error.response.data.message)
      setloading(false)
    }
  }

  return (
    <div className='h-screen w-full bg-[#e8bcf0] flex justify-center items-center flex-col'>
        <div className='h-125 w-100 bg-white rounded-md shadow-2xl'>
            <div className='h-40 w-full bg-[#be2ed6] shadow-xl rounded-t-md rounded-b-[100px] mb-10 font-bold flex justify-center items-center'>
              <div className='text-white font-bold text-xl'> Welcome to chatify</div>
              </div>
            <form className='w-100 flex justify-center items-center flex-col bg-white rounded-md gap-4' onSubmit={submithandler}>
                <input type='text' placeholder='username' className='w-90 px-3 border-2 border-[#da8ee7] rounded-md py-1 shadow-xl'
                onChange={(e)=>setusername(e.target.value)} value={username}/>
                <input type='email' placeholder='email' className='w-90 px-3 border-2 border-[#da8ee7] rounded-md py-1 shadow-xl'
                onChange={(e)=>setemail(e.target.value)} value={email}/>
                <div className='relative'>
                  <input type={!showpassword? "password":"text"} placeholder='password' className='w-90 px-3 border-2 border-[#da8ee7] rounded-md py-1 shadow-xl'
                  onChange={(e)=>setpassword(e.target.value)} value={password}/>
                  <p className='absolute left-78 bottom-2 font-bold text-[#be2ed6] cursor-pointer' onClick={()=>setshowpassword((prev)=>!prev)}>{showpassword?"hide":"show"}</p>
                </div>
                <p className='text-red-500 font-semibold'>{err}</p>
                <button className=' h-10 w-35 rounded-xl text-center bg-[#be2ed6] shadow-xl cursor-pointer font-bold text-white ' type='submit'>{loading? "loading...":"Sign UP"}</button>
            </form>
            <div className='w-full text-center mt-3 font-semibold  text-[14px]'>
              <span >Already Have An Account ? </span>
              <span className='text-[#be2ed6] font-bold cursor-pointer' onClick={()=>navigate("/signin")}>Login</span>
            </div>
        </div>
    </div>
  )
}

export default Signup
