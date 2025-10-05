const {mongoose,model} = require =("mongoose")

const schema = mongoose.schema({
    fullname:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    salt:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },profileImage:{
        type:String,
        require:true,
        default:"../public/images/default.png"
    },
    role:{
        type:String,
        enum:["USER","ADMIN"],
        default:"USER"
    }

},{timestamps:true})

const user = model("user",schema);


module.exports=user;