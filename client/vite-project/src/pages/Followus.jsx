import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import "../cssfiles/followus.css"

function Followus() {
  return (
    <div className="followus-container">
      <Navbar />

      <div className="social-section">
        <a className='links' href="https://instagram.com">
        <div className="social-card">
          <img alt="Instagram" src="instagram.jpg" />
  
          <h2>Follow us on Instagram </h2>
       
        </div>
             </a>
        <div className="social-card">
               <a className='links' href="https://facebook.com">
          <img alt="Facebook" src="faceboook.jpg" />
          <h2>Follow us on Facebook</h2>
    </a>    </div>
   <a className='links' href="https://x.com">
        <div className="social-card">
          <img alt="X" src="x.jpg" />
          <h2>Follow us on X</h2>
        </div></a>
      </div>
   <a className='links' href="/rebulk">
      <div className="logo-container">
        <img src="rebulklogo.png" alt="logo" className="site-logo" />
      </div>
</a>
      <Footer />
    </div>
  )
}

export default Followus
