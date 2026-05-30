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
      navigate("/profile")
    }catch(error){
      console.log(error.response.data.message)
      seterr(error.response?.data?.message || "Signup failed")
      setloading(false)
    }
  }

  return (
    <div className='min-h-screen w-full bg-[#e8bcf0] flex justify-center items-center flex-col p-4 md:p-0'>
        <div className='w-full max-w-sm bg-white rounded-md shadow-2xl'>
            <div className='h-32 md:h-40 w-full bg-[#be2ed6] shadow-xl rounded-t-md rounded-b-[100px] mb-6 md:mb-10 font-bold flex justify-center items-center'>
              <div className='text-white font-bold text-lg md:text-xl text-center px-4'> Welcome to chatify</div>
            </div>
            <form className='flex justify-center items-center flex-col bg-white rounded-md gap-4 px-4 md:px-6 pb-6' onSubmit={submithandler}>
                <input type='text' placeholder='username' className='w-full px-3 border-2 border-[#da8ee7] rounded-md py-2 shadow-xl text-sm md:text-base'
                onChange={(e)=>setusername(e.target.value)} value={username}/>
                <input type='email' placeholder='email' className='w-full px-3 border-2 border-[#da8ee7] rounded-md py-2 shadow-xl text-sm md:text-base'
                onChange={(e)=>setemail(e.target.value)} value={email}/>
                <div className='relative w-full'>
                  <input type={!showpassword? "password":"text"} placeholder='password' className='w-full px-3 border-2 border-[#da8ee7] rounded-md py-2 shadow-xl text-sm md:text-base'
                  onChange={(e)=>setpassword(e.target.value)} value={password}/>
                  <p className='absolute right-3 top-2 font-bold text-[#be2ed6] cursor-pointer text-sm md:text-base' onClick={()=>setshowpassword((prev)=>!prev)}>{showpassword?"hide":"show"}</p>
                </div>
                <p className='text-red-500 font-semibold text-sm'>{err}</p>
                <button className='h-10 w-full md:w-32 rounded-xl text-center bg-[#be2ed6] shadow-xl cursor-pointer font-bold text-white text-sm md:text-base hover:bg-[#a0228a] transition' type='submit'>{loading? "loading...":"Sign UP"}</button>
            </form>
            <div className='w-full text-center mt-2 md:mt-3 font-semibold text-sm md:text-base pb-4'>
              <span className='text-gray-700'>Already Have An Account? </span>
              <span className='text-[#be2ed6] font-bold cursor-pointer hover:underline' onClick={()=>navigate("/signin")}>Login</span>
            </div>
        </div>
    </div>
  )
}

export default Signup
