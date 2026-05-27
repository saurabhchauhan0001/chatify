import { createSlice } from "@reduxjs/toolkit";

let messageslice=createSlice({
    name:"message",
    initialState:{
        messagedata:[],
    },
    reducers:{
        setmessagedata:(state,action)=>{
            state.messagedata=action.payload
        },
        addmessage:(state,action)=>{
            state.messagedata.push(action.payload)
        }
    }
})

export let {setmessagedata,addmessage}=messageslice.actions

export default messageslice.reducer
