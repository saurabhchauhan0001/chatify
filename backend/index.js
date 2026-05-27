import express from "express"
import { authrout } from "./routes/auth_rout.js"
import { DBconnected } from "./config/db.js"
import dotenv from "dotenv"
import cors from "cors"
import { currentuser } from "./routes/currentuser_route.js"
import cookieParser from "cookie-parser"
import { messageroute } from "./routes/mesage_route.js"
import { app, server } from "./socket/socket.js"
dotenv.config()



app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))

app.use("/api",authrout)
app.use("/api",currentuser)
app.use("/api",messageroute)

let port=process.env.PORT || 6000
server.listen(port,()=>{
    DBconnected()
    console.log(`server is started at port no ${port}`)
})