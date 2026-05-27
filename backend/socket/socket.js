import http from "http"
import express from "express"
import { Server } from "socket.io"

let app=express()

let server=http.createServer(app)

 export let io=new Server(server,{
    cors:{
        origin:"http://localhost:5173",
    }
})

export let usersocketmap={}

export let getreceiversocketid=(receiver)=>{
    return usersocketmap[receiver]
}

io.on("connection",(socket)=>{
    let userid=socket.handshake.query.userid
    if(userid!=undefined){
        usersocketmap[userid]=socket.id
    }

    io.emit("getonlineusers",Object.keys(usersocketmap))
    
    socket.on("disconnect",()=>{
        if(userid){
            delete usersocketmap[userid]
        }
        io.emit("getonlineusers",Object.keys(usersocketmap))
    })
})

export {app,server}
