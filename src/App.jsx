import { useState } from 'react'
import './App.css'
import Register from './Pages/Register'
import { Routes, Route, } from 'react-router'

function App() {

  return (
    <>
    <div className="flex h-193 w-379 relative -left-37 -top-8 p-5 m-0 justify-center items-center backdrop-blur-2xl bg-black/40">
    <Routes>
      <Route path='/' element={<Register />}/>
    </Routes>

    </div>
   
    </>
  )
}

export default App
