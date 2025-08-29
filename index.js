require('dotenv').config();

const express=require("express");
const app=express();

const port=process.env.PORT;

app.get("/",(req,res)=>{
    res.send("Hello World");
})

app.get("/login",(req,res)=>{
    res.send("<h1>Welcome to the login page</h1>");
})

app.listen(port,()=>{
    console.log(`Listen at port number:${port}`);
})