import express from "express";
import { CreateAdmin, LoginAdmin, LogoutAdmin } from "../controllers/AdminController.js";
import { isLoggedAdmin } from "../utils/IsAdminAuth.js";
import { AddUser, AllUserprofile , } from './../controllers/UserController.js';
import { GetAdminProfile } from "../controllers/AdminController.js";
export const AdminRoute = express.Router();

// Public Routes
AdminRoute.post("/signupAdmin", CreateAdmin);
AdminRoute.post("/loginadmin", LoginAdmin);
AdminRoute.get("/checkauth" , isLoggedAdmin )
AdminRoute.get("/logout",  LogoutAdmin); // new logout route

// Protected Routes
AdminRoute.get("/getadminprofile", GetAdminProfile); // no :id needed
AdminRoute.post("/addUser", AddUser);
AdminRoute.get("/userprofle", AllUserprofile);

