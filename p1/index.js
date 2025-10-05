const express = require("express")
// const users = require("./MOCK_DATA.json")
const app = express()
const fs = require("fs")
const mongoose = require("mongoose")



app.use(express.urlencoded({extended:false}))
app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/p1-try")
.then(()=>{console.log("mongo db connected")})
.catch((error)=>console.log(error))

const Newschema = new mongoose.Schema({
    firstname:{type:String,require:true},
    lastname:{type:String,require:true},
    email:{type:String,require:true,unique:true},
    job_title:{type:String,require:true,},
    gender:{type:String,require:true,},
},{timestamps:true})

const users = mongoose.model("user",Newschema)



app.get("/api/user", async (req,res)=>{
    const allusers = await users.find({})
    res.json({allusers})
})



app.get("/api/user/:id",async(req,res)=>{
    const user = await users.findById(req.params.id)
    res.json({user})
})
app.post("/api/user",async (req,res)=>{
    const body =req.body
    console.log(body)
    await users.create({
        firstname:body.first_name,
        lastname:body.last_name,
        email:body.email,
        gender:body.gender,
        job_title:body.job_title,
    })

    res.json({success:true})


    // users.push({...body,id:users.length+1})
    // fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(error)=>{})
    // res.json({success:true,id:users.length})

})
app.patch("/api/change",async (req,res)=>{
    // const body=req.body;
    // const data=JSON.parse(fs.readFileSync("./MOCK_DATA.json","utf-8"))

    // const newData = data.map((user)=>{
    //     if(user.id==body.id){
    //         return {...user,...body};
    //     }
    //     return user;
    // })

    // fs.writeFile("./MOCK_DATA.json",JSON.stringify(newData),(error)=>{if(error)res.json({status:false})})


    //     /// you can attach headers
    //     res.header("x-name","***") //always add x in the front of custom headers
    // res.status(201).json({success:true,message:"updated successfuully"})

    await users.findByIdAndUpdate(req.params.id,{lastname:"changed"})
    return res.json({status:"successed"})
})

app.delete("/api/delete/:id",async (req,res)=>{
    await users.findByIdAndDelete(req.params.id,{lastname:"changed"})
    return res.json({status:"successed"})
})


app.listen(8000,()=>{console.log("server is runing")})