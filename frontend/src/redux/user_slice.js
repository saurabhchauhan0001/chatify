import { createSlice } from "@reduxjs/toolkit";

let userslice=createSlice({
    name:"user",
    initialState:{
        userdata:null,
        otherusers:null,
        selecteduser:null,
        socket:null,
        onlineusers:null
    },
    reducers:{
        setuserdata:(state,action)=>{
            state.userdata=action.payload
        },
        setotherusers:(state,action)=>{
            state.otherusers=action.payload
        },
        setselecteduser:(state,action)=>{
            state.selecteduser=action.payload
        },
        setsocket:(state,action)=>{
            state.socket=action.payload
        },
        setonlineusers:(state,action)=>{
            state.onlineusers=action.payload
        }
    }
})

export let {setuserdata,setotherusers,setselecteduser,setsocket,setonlineusers}=userslice.actions

export default userslice.reducer