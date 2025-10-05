const express = require("express")
const router = express.Router()
const {login,signin} = require("../controller/login")

router.post("/login",login)
router.post("/signin",signin)


module.exports=router