const shortid = require("shortid")
const url = require("../models/schema")
// const shortid = require("shortid")

async function handleGenerateNewShortUrl(req,res){

    const body = req.body
    if(!body.url){
        return res.status(400).json({success:false,message:"url is require"})
    }
    const shortId=shortid.generate();
    await url.create({shortId:shortid(),
        redirectUrl:body.url,
        visitHistory:[]
    });
    
    
    return res.json({id:shortId})

}

async function analytics(req,res){
    const shortId=req.params.shortId
    const result = await url.findOne({shortId})
    console.log(result)
    return res.json({totalclicks:result.visitHistory.length,analytics:result.visitHistory})
}

module.exports={handleGenerateNewShortUrl,analytics}