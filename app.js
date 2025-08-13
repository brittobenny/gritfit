const express = require("express")
const mongoose = require("mongoose")
const Bcrypt = require("bcrypt")
const Cors = require("cors")
const jwt = require("jsonwebtoken")

let app=express()

app.get("/",(req,res)=>
{
    res.send("hello")
})

app.listen(4000,()=>
{
    console.log("Server started")
})