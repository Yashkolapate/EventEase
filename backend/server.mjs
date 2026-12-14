import express from 'express'
import path from 'path'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import {registerauth,loginauth,Oregisterauth,orglogin} from './auth/Middleware.mjs'
import { fileURLToPath } from 'url'
import UserModel from "./Models/users.mjs"
import mongoose from 'mongoose'
import organiserModel from './Models/organiser.mjs'

const app =express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({
    path: path.join(__dirname,".env")
})
const JWT_SECRET=process.env.JWT_SECRET
mongoose.connect(process.env.MONGO_URI)



app.use(express.json())
app.use(express.static(path.join(__dirname,"../frontend")))



app.get('/',(req,res)=>{
     res.sendFile(path.join(__dirname,"../frontend/index.html"))
})

app.get('/register',(req,res)=>{
    res.status(200).sendFile(path.join(__dirname,"../frontend/registration.html"))
})

app.post('/register',registerauth,async(req,res)=>{
    try{
        const{email,password}=req.body;
        await UserModel.create({
            email,
            password
        })
        return res.json({
            message :"registration successfull"
        })
    }
    catch(err){
        res.json({
            message :"registration failed!"
        })
    }
})

app.post('/orgregister',Oregisterauth,async(req,res)=>{
    try{
          const {email,password}=req.body;
          await organiserModel.create({
            email,
            password
          })    
           return res.status(200).json({
            message :"registration successfull"
        }) 
    }
    catch(err){
        res.status(500).json({
            message :"registration failed!"
        })
    }
})

app.get('/login',(req,res)=>{
     res.status(200).sendFile(path.join(__dirname,"../frontend/login.html"))
})
app.post('/login',loginauth,async(req,res)=>{
      const user = req.user
      const token= jwt.sign({
        user
      },JWT_SECRET)
     res.status(200).json({
        message:token
     })

})

app.post('/orglogin',orglogin,(req,res)=>{
    const organiser= req.organiser
    const token=jwt.sign({
        organiser
    },JWT_SECRET)
    res.status(200).json({
        message:token
    })
})

app.listen(3000,()=>{
    console.log("app is running on http://localhost:3000")
});