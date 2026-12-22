import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/login'
import Register from './pages/register'
import UserDashboard from './pages/UseDash'
import OrganizerDashboard from './pages/orgDash'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/userDash"
          element={<UserDashboard />}
        />

        <Route
          path="/orgDash"
          element={<OrganizerDashboard />}
        />
      </Routes>
    </>
  )
}

export default App