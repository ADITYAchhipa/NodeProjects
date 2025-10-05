const http = require("http");
const fs = require("fs");
const url = require("url")

const myserver = http.createServer((req,res)=>{
    if(req.url==="/favicon.ico") return res.end();
    const log=`${Date.now()} : ${req.url} new request recived \n`;
    const myurl=url.parse(req.url,true)
    fs.appendFile("log.txt",log,(error,data)=>{
        switch(myurl.pathname){
            case "/":res.end("Home")
                     break;
            case "/about": const username=myurl.query.myname;

                res.end(`hii ${username}`)

            
        }
    })
})

myserver.listen(8000,()=>{console.log("server started")})