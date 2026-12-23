import { useState } from "react"
import api from "../services/api.mjs"
function login(){
    const [user,toggleuser]=useState(true)
    const [email,setemail]=useState('')
    const [pass,setpasss] =useState('')

     async function formhandler(e) {
            e.preventDefault()
            try{
            const endpoint= user ?"/login":"/orglogin"
            const response = await api.post(endpoint,{
                email,
                password:pass
            })
            localStorage.setItem(user ? "usertoken":"orgtoken",response.data.message)
            window.location.href=user ?"/userDash":"/orgDash"
            }
            catch(err){
                  alert(err.response.data.message)
            }
        }
    return(
        <>
        <h1>login form</h1>
        <div className="btn">
            <button onClick={()=>toggleuser(true)} style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>user</button>
            <button onClick={()=>toggleuser(false)} style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>organiser</button>
        </div>

       <form onSubmit={formhandler}>
           <input type="email" value={email} onChange={(e)=>setemail(e.target.value)} placeholder="Enter email "  />
         <br/>
         <input type="password" value={pass} onChange={(e)=>setpasss(e.target.value)} placeholder="Enter password " />
         <br/>
         <button style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>login as {user ?"user":"organiser"}</button>  
       </form>
        </>
    )
}

export default login