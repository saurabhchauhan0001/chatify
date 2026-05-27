import { useDispatch, useSelector } from "react-redux"
import {useEffect} from "react"
import axios from "axios"
import { setotherusers } from "../redux/user_slice.js"

 let Getothertusers=async ()=>{
    let dispatch=useDispatch()
    let {userdata}=useSelector(state=>state.user)
    useEffect(()=>{
        let fetchuser=async()=>{
            try{
                let result=await axios.get("http://localhost:8000/api/otherusers",{withCredentials:true})
                dispatch(setotherusers(result.data))
            }catch(error){
                console.log(error)
            }
        }
        fetchuser()
    },[userdata])
 }

 export default Getothertusers