import express from 'express'
import path from 'path'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import {registerauth,loginauth,Oregisterauth,orglogin,NormalAuth} from './auth/Middleware.mjs'
import { fileURLToPath } from 'url'
import UserModel from "./Models/users.mjs"
import mongoose from 'mongoose'
import organiserModel from './Models/organiser.mjs'
import CardModel from './Models/EventCard.mjs'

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

app.get('/db/sport',NormalAuth,async(req,res)=>{
        try{
             const sportcards= await CardModel.find({"category":"sport"})
             return res.status(200).json(sportcards)
        }
        catch(err){
             return res.status(500).json({
                message:"server error"
             })
        }

})
app.get('/db/music',NormalAuth,async(req,res)=>{
        try{
             const musiccards= await CardModel.find({"category":"music"})
             return res.status(200).json(musiccards)
        }
        catch(err){
             return res.status(500).json({
                message:"server error"
             })
        }

})
app.get('/db/cinema',NormalAuth,async(req,res)=>{
        try{
             const cinemacards= await CardModel.find({"category":"cinema"})
             return res.status(200).json(cinemacards)
        }
        catch(err){
             return res.status(500).json({
                message:"server error"
             })
        }

})

app.post('/userDash',NormalAuth,(req,res)=>{
       res.status(200).json({
        message : "welcome to dashbord"
       })
})

app.get('/all',NormalAuth,async(req,res)=>{
    try{
        const allcards=await CardModel.find({})
        return res.status(200).json(allcards)
    }
    catch(err){
            return res.status(500).json({
                message:"server error"
             })
    }
})
app.listen(3000,()=>{
    console.log("app is running on http://localhost:3000")
});