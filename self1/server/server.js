const express = require("express")
const user = require("./routers/user")
const connectDB = require("./connecter/connect")

const app =express();
const port = 8000;

connectDB()
.then(console.log("mongo db is connected"))

app.use(express.json())
// app.use(express.urlencoded({}))
app.get("/",(req,res)=>
{
    console.log("get request is handled")
    res.json({success:true})
})

app.use("/user",user);

app.listen(port,()=>{console.log("server is runing on the port http://localhost:8000")})