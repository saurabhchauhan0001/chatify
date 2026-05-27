import {configureStore} from "@reduxjs/toolkit"
import userslice from "./user_slice.js"
import messageslice from "./message_slice.js"
export let store=configureStore({
    reducer:{
        user:userslice,
        message:messageslice
    }
})
