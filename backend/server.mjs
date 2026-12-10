import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
const app =express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(express.static(path.join(__dirname,"../frontend")))

app.get('/',(req,res)=>{
     res.sendFile(path.join(__dirname,"../frontend/index.html"))
})
app.get('/register',(req,res)=>{
    res.status(200).sendFile(path.join(__dirname,"../frontend/registration.html"))
})

app.get('/login',(req,res)=>{
     res.status(200).sendFile(path.join(__dirname,"../frontend/login.html"))
})

app.listen(3000,()=>{
    console.log("app is running on http://localhost:3000")
});