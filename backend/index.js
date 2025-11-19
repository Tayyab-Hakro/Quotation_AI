import express from "express"
import dotenv from "dotenv"
import { AdminRoute } from "./routes/AdminAuthRoutes.js"
import { Connecttodb } from "./utils/Connectdb.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import { isLoggedAdmin } from "./utils/IsAdminAuth.js"
dotenv.config()
const app = express()
app.use(express.json())
app.use(cookieParser())

app.use(cors({
  origin: "http://localhost:5173", // your frontend
  credentials: true, // allow cookies to be sent
}));
const PORT = process.env.Port
Connecttodb();
app.get("/" , (req , res)=> {
  res.send("Server is running.")
});

app.use("/admin/api" , AdminRoute);
app.get("/api/auth/me" ,isLoggedAdmin ,  (req , res) => {
res.status(200).json({data: req.admin});
});
app.listen(PORT , ()=>{
    console.log(`Port is runing ${PORT}`)
})