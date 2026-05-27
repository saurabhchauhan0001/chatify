import { Router } from "express";
import isauth from "../middleware/is_auth.js";
import { upload } from "../middleware/multer.js";
import { getmessages, sendmessage } from "../controlers/message_controler.js";

export let messageroute=Router()

messageroute.post("/send/:receiver",isauth,sendmessage)
messageroute.get("/getmessage/:receiver",isauth,getmessages)