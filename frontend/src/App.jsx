import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Signup from './pages/signup.jsx'
import Signin from './pages/signin.jsx'
import Getcurrentuser from './customhooks/getcurrentuser.jsx'
import { useDispatch, useSelector } from 'react-redux'
import Profile from './pages/profile.jsx'
import Home from './pages/home.jsx'
import Getothertusers from './customhooks/getotherusers.jsx'
import Getmessages from './customhooks/getmessages.jsx'
import { useEffect, useState } from 'react'
import io from "socket.io-client"
import { setonlineusers, setsocket } from './redux/user_slice.js'

function App() {
  Getcurrentuser()
  Getothertusers()
  Getmessages()
  let {userdata,socket,onlineusers,selecteduser,otherusers}=useSelector(state=>state.user)
  let dispatch=useDispatch()
  let [popups,setpopups]=useState([])

  useEffect(()=>{

    if(userdata){
      let socketio=io(`http://localhost:8000`,{
      query:{
        userid:userdata?._id
      }
    })
    dispatch(setsocket(socketio))
    socketio.on("getonlineusers",(users)=>{
      dispatch(setonlineusers(users))
    })

    return ()=>socketio.close()
    
    }else{
      if(socket){
        socket.close()
        dispatch(setsocket(null))
      }
    }
  },[userdata])

  useEffect(()=>{
    if(!socket || !userdata?._id) return

    let handlepopupmessage=(mess)=>{
      if(mess?.sender===userdata._id) return

      if(selecteduser?._id && mess?.sender===selecteduser._id){
        return
      }

      let sendername=otherusers?.find((user)=>user._id===mess?.sender)?.name || "Unknown user"
      let popupid=`${Date.now()}-${Math.random()}`

      setpopups((prev)=>[...prev,{
        id:popupid,
        sendername,
        text:mess?.message || ""
      }])

      setTimeout(()=>{
        setpopups((prev)=>prev.filter((popup)=>popup.id!==popupid))
      },3500)
    }

    socket.on("newmessage",handlepopupmessage)
    return ()=>socket.off("newmessage",handlepopupmessage)
  },[socket,userdata,selecteduser,otherusers])

  return (
    <div>
      <Routes>
        <Route path="/signup" element={userdata? <Navigate to="/profile"/>: <Signup/>}/>
        <Route path="/signin" element={userdata? <Navigate to="/"/>:<Signin/>}/>
        <Route path="/" element={userdata? <Home/>: <Navigate to="/signin"/>}/>
        <Route path="/profile" element={userdata? <Profile/>: <Navigate to="signup"/>}/>
      </Routes>

      {popups.length>0 && (
        <div className='fixed top-4 right-4 z-50 flex flex-col gap-3'>
          {popups.map((popup)=>(
            <div key={popup.id} className='bg-white shadow-xl border border-gray-200 rounded-xl px-4 py-3 w-80'>
              <h3 className='font-semibold text-[#7a1486] truncate'>{popup.sendername}</h3>
              <p className='text-sm text-gray-700 truncate'>{popup.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
