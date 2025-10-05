const express = require("express")
const urlRouter = require("./router/url")
const app=express()
const {connectToDB }= require("./connect")
const url= require("./models/schema")

const port=8001;
connectToDB( "mongodb://localhost:27017/short-url")
.then(()=>{console.log("connected to db")})
app.use(express.json())
// app.get("/",(req,res)=>{console.log("Hello world!")})



app.use("/url",urlRouter)

app.get('/:shortId', async (req,res)=>{
    const shortId=req.params.shortId;
    const entry = await url.findOneAndUpdate({
        shortId
    },{
        $push:{
            visitHistory:{timestamp: Date.now()},
        },
    });
    res.redirect(entry.redirectUrl)
})
app.listen(port,(()=>console.log("server is runing")))