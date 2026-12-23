import UserModel from "../Models/users.mjs";
import organiserModel from "../Models/organiser.mjs";
import path from 'path'
import {z} from 'zod'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)



const registerauth=async(req,res,next)=>{
    try{
    const {email} = req.body;
   const emailSchema=z.string().min(1,"email required").email("enter valid email");
    const valid_email=emailSchema.safeParse(email)
    
    if(!valid_email.success){
         return res.status(404).json({
             message: "Email validation failed",
         })
    }
    const user= await UserModel.findOne({email})
    if(user){
        return res.json({
            message :"user already exist!"
        })
    }
    next();
}
  catch(err){
    console.log(err)
    return res.status(500).json({
        message : "server error!"
    })
  }
    

}

const loginauth=async(req,res,next)=>{
    try{
     const email=req.body.email
     const password= req.body.password
     const emailSchema=z.string().email()
     const result=emailSchema.safeParse(email)
     if(!result.success){
         return res.status(404).json({
            message:"Invalid email"
         })
    }
    const user= await UserModel.findOne({
        email:email,
        password:password
    })
    if(!user){
      return res.status(401).json({
        message :"Invalid credentials!"
      })

    }
      req.user=user._id
      next()
}

 catch(err){
    return res.json({
        message:"server error !"
    })
}
}
const Oregisterauth=async(req,res,next)=>{
    try{
    const {email}= req.body;
    const emailSchema=z.string().min(1,"email required").email("enter valid email");
    const valid_email=emailSchema.safeParse(email);
    if(!valid_email.success){
        return res.status(400).json({
            message:"invalid email"
        })
    }
    const organiser=await organiserModel.findOne({email})
    if(organiser){
         return res.json({
            message :"organiser already exist!"
        })
    }
    next()
}
 catch(err){
     return res.status(500).json({
            message :"server error!"
        })
 }

}
const orglogin=async(req,res,next)=>{
    try{
    const {email,password}=req.body;
    const emailSchema=z.string().email()
     const result=emailSchema.safeParse(email)
     if(!result.success){
         return res.status(404).json({
            message:"Invalid email"
         })
    }
    const organiser = await organiserModel.findOne({
        email,
        password,
    })
   if(!organiser){
           return res.status(401).json({
            message :"invalid credentials!"
           })
   }
   req.organiser=organiser._id
   next();
}
  catch(err){
     return res.status(501).json({
            message :"server error"
           })
  }
}
const NormalAuth=async(req,res,next)=>{
    const token = req.headers.authorization?.split(" ")[1];
    if(!token){
        return res.status(401).json({
            message :token
        })    
    }
    req.token = token
    next()
}


export {registerauth,loginauth,Oregisterauth,orglogin,NormalAuth};