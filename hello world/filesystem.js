const { error } = require("console");
const fs = require("fs");
const os = require("os")

// const x=fs.writeFileSync("./text.txt","hii my name is aditya ")
// console.log(x)

// it do not return anything it is use a function inside it is called callback function
// async
// fs.writeFile("./text.txt","hii my name is aditya ",(error)=>{console.log("error will be encounter here")})


// read file

// const y = fs.readFileSync("./text.txt","binary")
// console.log(y)



// fs.readFileSync("./text.txt","utf-8",(error,result)=>{
//     if(error){
//         console.log("some error is encounter here")
//     }
//     else{
//         console.log("your code is working completely fine")
//     }
// })

// if you are using both sync or both asynk completely fine
// but if the below one is synk and above one is asynk then it removes the first command of below append 

// fs.writeFile("./text.txt","x",(error)=>{})
// const temp =fs.appendFileSync("./text.txt"," hey i am using append \n",(error)=>{})
// console.log(temp)


// fs.appendFileSync("./text.txt",`${Date.now()} hey there \n`)

// fs.cpSync("./text.txt","./copy.txt")

// fs.unlinkSync("./copy.txt")


// console.log(fs.statSync("./text.txt")) //return every thing about file
// console.log(fs.statSync("./text.txt").isDirectory()) //more specific


// in sync they require threads and the maximum no. of threads = the maximum no. of workers 
// asynnc take more time


// console.log(os.cpus().length)
fs.mkdirSync('./my-docs/a/b',{recursive:true})