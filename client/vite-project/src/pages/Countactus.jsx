import React, { useState } from "react";
import "../cssfiles/countactus.css"
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import addNotification from 'react-push-notification';
import { Notifications } from 'react-push-notification';

function ContactUs() {
  const [formData, setFormData] = useState({ username: "", email: "", query: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch ("http://localhost:5000/db/send-email",{
          method:"POST",
          headers:{ "Content-Type": "application/json" },
          body: JSON.stringify(formData),
  });
  
  
setFormData({ username: "", email: "", query: "" })
 addNotification({
            title: 'Submitted',
            subtitle: 'Thank you',
            message: 'Your Query Is Submited Succefully',
            theme: 'darkblue',
           // when using native, your OS will handle theming.
        });
  };


  
  

  return (
    <> 
    <Navbar /> <br />
    <div className="notefiy"> <Notifications /></div>
      
    <div className="contact-container">
       
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        We’d love to hear from you! Fill out the form below and we’ll get back
        to you soon.
      </p>

      <form onSubmit={handleSubmit} className="contact-form">
        <input
          type="text"
          name="username"
          placeholder="Enter your name"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="query"
          placeholder="Enter your query"
          rows="5"
          value={formData.query}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>

      {submitted && (
        <div className="notification">✅ Submitted Successfully!</div>
      )}


    </div>
          <Footer />
    </>
  );
}

export default ContactUs;
