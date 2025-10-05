const express = require("express")
const path = require("path")
const multer  = require('multer')

const app=express();
const port=8000;


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, './upload')
  },
  filename: function (req, file, cb) {
    
    return cb(null, `${Date.now()}-${file.originalname}`)
  }
})
const upload = multer({ storage })

app.set("view engine","ejs")
app.set("views",path.resolve("./views"))

app.use(express.json())
app.use(express.urlencoded({extended:false}))


app.get("/",(req,res)=>{
    return res.render("homepage")
})

// multiple files

app.post("/upload",upload.fields([{name:"profileImage"},{name:"coverImage"}]), (req,res)=>{
    return res.redirect("/")
})


// to upload single file

// app.post("/upload",upload.single("profileImage"), (req,res)=>{
//     return res.redirect("/")
// })


app.listen(port,()=>console.log("server is runing "))