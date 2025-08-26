import React from 'react'
import "../cssfiles/mainpage.css"
import Navbar from "../components/Navbar.jsx"
import Footer from "../components/Footer.jsx"
import { Link, useNavigate } from "react-router-dom";
function Mainpage() {

  const goto = useNavigate()
  return (
 <>
 <Navbar />
  <div className="maincon">

    <div className="col1">
      <span className="brand-name">REBULK</span>
      <p>
        <span>Resume made easy, Job Made Possible</span><br />
        Don’t let opportunities slip away. <br />
        Create a resume that works as hard as you do.<br />
        <div> <br /> <Link to="/builder" className='glow-btn'>Get Started</Link> </div>
      </p>
    </div>

    {/* Right side */}
    <div className="col2">
      <img src="resumeimgee.jpg" />
    </div>
  </div>
  <Footer />
</>

  )
}

export default Mainpage
