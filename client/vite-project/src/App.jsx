import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from "./startup/Login.jsx"
import Signup from "./startup/Signup.jsx"
import Builder from "./pages/Builder.jsx"
import Download from "./pages/Download.jsx"
import AboutUs from './pages/Aboutus.jsx'
import Mainpage from './pages/Mainpage.jsx'
import ContactUs from './pages/Countactus.jsx'
import Userdetails from './startup/Userdetails.jsx'
import ProtectedRoute from '../ProtectedRoute.jsx'
import Resume from './pages/Resume.jsx'

import Followus from './pages/Followus.jsx'

function App() {
  return (
    <>


      <Routes>
        <Route path='/' element={<Login />} />


        <Route path='/user' element={<ProtectedRoute><Userdetails /></ProtectedRoute>} />
        <Route path='/rebulk' element={<ProtectedRoute><Mainpage /></ProtectedRoute>} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/builder' element={<Builder />} />
        <Route path='/download' element={<ProtectedRoute><Download /></ProtectedRoute>} />
        <Route path='/aboutus' element={<ProtectedRoute><AboutUs /></ProtectedRoute>} />
        <Route path='/contactus' element={<ProtectedRoute><ContactUs /></ProtectedRoute>} />
        <Route path='/preview' element={<ProtectedRoute><Resume /></ProtectedRoute>} />
        <Route path="/followus" element={<ProtectedRoute><Followus /></ProtectedRoute>} />

      </Routes>
    </>
  )
}

export default App