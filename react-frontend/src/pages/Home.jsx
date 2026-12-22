
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home">
      <h1>Welcome to EventEase</h1>

      <p>
        <b>organise.invite.Enjoy</b>
      </p>

      <div className="btn">
        <Link to="/register">
          <button style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>Register</button>
        </Link>

        <Link to="/login">
          <button style={{margin:"10px",backgroundColor:"purple",border:"none",borderRadius:"2px",cursor:"pointer"}}>Login</button>
        </Link>
      </div>
    </div>
  )
}

export default Home
