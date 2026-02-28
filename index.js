const express=require("express");
const app=express();
const mongoose=require("mongoose")
const port=process.env.port || 1995;
require("dotenv").config()

app.get("/dashboard",(req,res)=>{
    res.send("this is dashboar");
})

app.get("/home",(req,res)=>{
    res.send("this is home");
})



app.listen(port,()=>{
    console.log(`server is running on port${port}`)
})




//mongodb+srv://AliAfzal:<db_password>@cluster0.egy8fbh.mongodb.net/?appName=Cluster0
mongoose.connect(process.env.Mongo_URI)
.then(()=>{
    console.log('db connected')
})

.catch((error)=>{
console.log(error);
})