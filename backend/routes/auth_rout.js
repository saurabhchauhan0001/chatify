import { Router } from "express";
import { logout, signin, signup } from "../controlers/auth_controler.js";

export let authrout=Router()

authrout.post("/signup",signup)
authrout.post("/signin",signin)
authrout.get("/logout",logout)