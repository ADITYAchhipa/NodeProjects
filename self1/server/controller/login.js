const user = require("../models/userSchema");
const bcrypt = require('bcrypt')
async function login(req, res) {
    try {
        const { Fullname, password } = req.body;

        if (!Fullname || !password) {
            return res.json({ success: false, message: "User details are required" });
        }

        const x = await user.findOne({ Fullname });

        if (!x) {
            return res.json({ success: false, message: "User not found" });
        }
        // console.log(x.Fullname);
        // return res.json({ success: true, message: "We are checking", user: x });

        if(bcrypt.compare(password,x.password)){
            return res.json({success:true,message:"user login successfully"})
        }
        else{
            return res.json({success:false,message:"invalid details"})
        }
        
    } catch (error) {
        console.error(error);
        return res.json({ success: false, message: "Something went wrong" });
    }
}
async function signin(req, res) {
    try {
        const { Fullname,email, password } = req.body;

        if (!Fullname || !password || !email) {
            return res.json({ success: false, message: "User details are required" });
        }

        const x = await user.findOne({ Fullname });

        if (x) {
            return res.json({ success: false, message: "user alreadye exists" });
        }

        const saltRounds = parseInt(process.env.HASH_SALT, 10);
        const hashpassword= await bcrypt.hash(password,saltRounds);
        

        user.create({
            Fullname:Fullname,
            email:email,
            password:hashpassword
        })

        return res.json({ success: true, message: "user created", user: x });
    } catch (error) {
        console.error(error);
        return res.json({ success: false, message: "Something went wrong" });
    }
}

module.exports = { login,signin };
