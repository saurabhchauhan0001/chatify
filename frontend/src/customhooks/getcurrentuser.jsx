// import { useDispatch, useSelector } from "react-redux"
// import {useEffect} from "react"
// import axios from "axios"
// import { setuserdata } from "../redux/user_slice.js"

//  let Getcurrentuser=async ()=>{
//     let dispatch=useDispatch()
//     let {userdata}=useSelector(state=>state.user)
//     useEffect(()=>{
//         let fetchuser=async()=>{
//             try{
//                 let result=await axios.get("http://localhost:8000/api/currentuser",{withCredentials:true})
//                 dispatch(setuserdata(result.data))
//             }catch(error){
//                 console.log(error)
//             }
//         }
//         fetchuser()
//     },[userdata])
//  }

//  export default Getcurrentuser

import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import axios from "axios";
import { setuserdata } from "../redux/user_slice.js";

const useCurrentUser = () => {
    const dispatch = useDispatch();
    const { userdata } = useSelector(state => state.user);

    useEffect(() => {
        const fetchuser = async () => {
            try {
                const result = await axios.get(
                    "http://localhost:8000/api/currentuser",
                    { withCredentials: true }
                );
                dispatch(setuserdata(result.data));
            } catch (error) {
                console.log(error);
            }
        };

        fetchuser();
    }, [dispatch]); // ❗ only dispatch here

    return userdata;
};

export default useCurrentUser;