const mongoose = require("mongoose");
const dontenv =require("dotenv")
dontenv.config();

const sinupDB = mongoose.createConnection(process.env.signupdb,)
 const resbuildDB = mongoose.createConnection("mongodb://localhost:27017/resbuild",)
const queryDB = mongoose.createConnection(process.env.querydb)

const signupSchema = new mongoose.Schema({
     biopic:String, 
    username:String,
    age:Number,
    email:String,
    password:String,
    conformpass:String
});
const resumeSchema = new mongoose.Schema({

     resbiopic:String,
     linkedin:String,
     github:String,
     builname:String,
     address:String,
     email:String,
     primaryedu:String,
     preuniedu:String,
     preuniedupercentage:Number,
     uniedu:String,
     uniedupercentage:Number,
     Achevment:String,
     jobrole:String,
     compname:String,
     experence:Number,
     hobbie:String,
     
     skills: {
    type: [String], // array of strings
    default: [],    // default empty
  }
});

const querySchema = new mongoose.Schema({
     username: String,
      email: String,
      query:String,
});
// const Login= loginDB.model("login",loginSchema)
const Querys = queryDB.model("querys",querySchema)
const Signup = sinupDB.model("signup",signupSchema)
const Resumebuild = resbuildDB.model("resbuild",resumeSchema)
module.exports={Querys,Signup,Resumebuild}