import { useState } from "react"
import api from "../services/api.mjs"
function register() {
    const [user, toggleuser] = useState(true)
    const [email,setmail]=useState('')
    const [pass,setpass]=useState('')

    async function formhandler(e){
          e.preventDefault();
          try{
            let endpoint=user ? "/register":"/orgregister"
            const response = await api.post(endpoint,{
                email,
                password :pass
            })
            alert(response.data.message)
          }
          catch(err){
               alert(err.response.data.message)
               
          }
    }
    return (
        <>
            <h1>registration form</h1>
            <div className="btn">

                <button onClick={() => toggleuser(true)} style={{ margin: "10px", backgroundColor: "purple", border: "none", borderRadius: "2px", cursor: "pointer" }}>user</button>

                <button onClick={() => toggleuser(false)} style={{ margin: "10px", backgroundColor: "purple", border: "none", borderRadius: "2px", cursor: "pointer" }}>organiser</button>

                <form onSubmit={formhandler}>
                    <input type="email" value={email} placeholder="Enter email " onChange={(e)=>setmail(e.target.value)} />

                    <br />
                    <input type="password" value={pass}  placeholder="create password " onChange={(e)=>{setpass(e.target.value)}} />
                    <br />

                    <button type="submit" style={{ margin: "10px", backgroundColor: "purple", border: "none", borderRadius: "2px", cursor: "pointer" }}>register as {user ? "user":"organiser"}</button>
                </form>

            </div>
        </>
    )
}

export default register