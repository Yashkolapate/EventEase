import { useState } from "react"

function login(){
    const [user,toggleuser]=useState(true)
    return(
        <>
        <h1>login form</h1>
        <div className="btn">
            <button onClick={()=>toggleuser(true)} style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>user</button>
            <button onClick={()=>toggleuser(false)} style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>organiser</button>
        </div>

       <div>
           {user ?<Userreg/> : <Orgreg/>}
       </div>
        </>
    )
}
function Userreg(){
      return(
         <>
         <input type="email" placeholder="Enter user email "  />
         <br/>
         <input type="password" placeholder="Enter user password " />
         <br/>
         <button style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>login</button>  
         </>
      )
}
function Orgreg(){
      return(
         <>
         <input type="email" placeholder="Enter organiser email "  />
         <br/>
         <input type="password" placeholder="Enter organiser password " />
         <br/>
         <button style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>login</button>  
         </>
      )
}
export default login