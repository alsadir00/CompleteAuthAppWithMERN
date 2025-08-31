import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Verify from './pages/Verify'
import Reset from './pages/Reset'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <div>
   
     <ToastContainer />
      <Routes>
        <Route path='/' element={<Home /> } />
        <Route path='/login' element={<Login /> } />
        <Route path='/reset' element={<Reset /> } />
        <Route path='/verify' element={<Verify /> } />
      </Routes>
    </div>
  )
}

export default App
