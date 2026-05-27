import { Router } from "express";
import { editprofile, getcurrentuser, getotherusers } from "../controlers/currentuser_controler.js";
import isauth from "../middleware/is_auth.js";
import { upload } from "../middleware/multer.js";
import multer from "multer";

export let currentuser=Router()

currentuser.get("/currentuser",isauth,getcurrentuser)
currentuser.put("/editprofile",isauth,upload.single("image"),editprofile)
currentuser.get("/otherusers",isauth,getotherusers)
