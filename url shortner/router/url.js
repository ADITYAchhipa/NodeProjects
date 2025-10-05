const express = require("express")
const mongoose = require("mongoose")
const {handleGenerateNewShortUrl,analytics} = require("../controller/url")
const router = express.Router();


router.post('/',handleGenerateNewShortUrl)

router.get("/analytics/:shortId",analytics)
module.exports=router