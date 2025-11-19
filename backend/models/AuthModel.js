import mongoose from "mongoose";


const AuthSchema = new mongoose.Schema({
    role :{
        type: String,
        required : true,
        enum : ['user' , 'admin'],
    },
    username :{
        type:String,
    },
    email :{
        type:String,
        required : true,
        unique : true
    },
    password :{
        type:String,
        required : true
    },
    companyname :{
        type:String,
        required : function(){
           return this.role === 'admin'
        },
    },
         createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "authModel",
    default: null,
  },


    date :{
        type:Date,
        default : Date.now()
    }

})

const AuthModel = mongoose.model("authModel" , AuthSchema)

export default AuthModel;