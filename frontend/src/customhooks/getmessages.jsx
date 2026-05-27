// import { useDispatch, useSelector } from "react-redux"
// import {useEffect} from "react"
// import axios from "axios"
// import { setmessagedata } from "../redux/message_slice.js"

//  let Getmessages=async ()=>{
//     let dispatch=useDispatch()
//     let {userdata,selecteduser}=useSelector(state=>state.user)
//     let {messagedata}=useSelector(state=>state.message)
//     useEffect(()=>{
//         let fetchmessages=async()=>{
//             try{
//                 let result=await axios.get(`http://localhost:8000/api/getmessage/${selecteduser._id}`,{withCredentials:true})
//                 dispatch(setmessagedata(result.data))
//             }catch(error){
//                 console.log(error)
//             }
//         }
//         fetchmessages()
//     },[selecteduser,userdata,messagedata])
//  }

//  export default Getmessages

import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import axios from "axios"
import { setmessagedata } from "../redux/message_slice.js"

const Getmessages = () => {
    const dispatch = useDispatch()
    const { selecteduser } = useSelector(state => state.user)

    useEffect(() => {
        const fetchmessages = async () => {
            try {
                if (!selecteduser?._id) {
                    dispatch(setmessagedata([]))
                    return
                }

                const result = await axios.get(
                    `http://localhost:8000/api/getmessage/${selecteduser._id}`,
                    { withCredentials: true }
                )

                dispatch(setmessagedata(result.data))
            } catch (error) {
                console.log(error)
                dispatch(setmessagedata([]))
            }
        }

        fetchmessages()
    }, [selecteduser, dispatch])

    return null
}

export default Getmessages
