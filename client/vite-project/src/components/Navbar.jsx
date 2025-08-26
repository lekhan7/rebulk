import React from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'
import Mainpage from "../pages/Mainpage.jsx"
import "../cssfiles/navbar.css"

function Navbar() {
  return (
    <>
      <div className="navbar">
        <Link to="/rebulk" className="brand">REBULEK</Link>

        <div className="navbar-links">
          <Link to="/aboutus">About Us</Link>
          <Link to="/contactus">Contact Us</Link>
          <Link to="/followus">Follow Us</Link>
          <Link className='loginbtn' to="/user">User</Link>
        </div>
      </div>

      

      <div>
      
      </div>
    </>
  )
}

export default Navbar
