import { LogIn } from 'lucide-react'
import Register from './Pages/Register'
import { Routes, Route } from 'react-router'
import Login from './Pages/Login'
import Home from './Pages/Home'

function App() {
  return (
    <div className="
      min-h-screen flex justify-center items-center
      lg:h-193 lg:w-379 lg:relative lg:-left-37 lg:-top-8
      px-4
    ">
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<Home />} />
      </Routes>
    </div>
  )
}

export default App
