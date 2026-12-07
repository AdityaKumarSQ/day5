import dotenv from "dotenv";
dotenv.config();
import express from "express";
import emailRoute from "./routes/email.route.js";
const app = express();
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use("/api/email",emailRoute),

app.get("/health",(req,res)=>{
    res.send("Server is running healthy")
})


const port = process.env.PORT || 3000;
app.listen(port,(req,res)=>{
    console.log(`app is running on port ${port}`);
    
})