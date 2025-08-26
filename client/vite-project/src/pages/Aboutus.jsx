import React from "react";
import "../cssfiles/aboutus.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <>
    <Navbar />
    <div className="aboutus-container">
      <div className="aboutus-header">
        <h1>About <span className="brand">REBULK</span></h1>
        <p>Your Free Resume Builder</p>
      </div>

      <div className="aboutus-content">
        <section>
          <h2>Who We Are</h2>
          <p>
            Welcome to <span className="brand">REBULK</span>, your one-stop
            platform for creating professional resumes with ease and absolutely
            <strong> no cost</strong>. We believe that opportunities should not
            be limited by expensive tools or complex designs—everyone deserves a
            resume that truly reflects their skills, experience, and potential.
          </p>
        </section>

        <section>
          <h2>Our Vision</h2>
          <p>
            To empower individuals across the globe with accessible and
            professional resume-building tools, ensuring that career growth is
            not limited by resources or cost.
          </p>
        </section>

        <section>
          <h2>Our Mission</h2>
          <ul>
            <li>Provide <strong>100% free resume building</strong> with no hidden charges.</li>
            <li>
              Offer modern and professional templates that are{" "}
              <strong>ATS-friendly</strong>.
            </li>
            <li>
              Make resume creation as simple as filling out a form—no design
              skills required.
            </li>
            <li>Enable instant resume downloads in high-quality formats.</li>
          </ul>
        </section>

        <section>
          <h2>Why Choose REBULK?</h2>
          <ul>
            <li>Free, forever—no subscriptions or premium traps.</li>
            <li>Easy-to-use interface designed for all experience levels.</li>
            <li>Download resumes instantly in multiple formats.</li>
            <li>
              Continuously updated with fresh designs and industry standards.
            </li>
          </ul>
        </section>

        <section>
          <h2>Our Story</h2>
          <p>
            REBULK was founded by <strong>Lekhan Karumbaiah</strong> with a
            simple belief:{" "}
            <em>
              “A great career should begin with a great resume—and it shouldn’t
              cost a dime.”
            </em>{" "}
            Since its inception, REBULK has helped countless individuals craft
            resumes that open doors to opportunities, without charging them a
            single penny.
          </p>
        </section>

        <section className="contact-section">
          <h2>Contact Us</h2>
          <p>📧 Email: <Link to="/contactus">karumbaiahktl@gmail.com</Link></p>
        </section>
      </div>
    </div>
    <Footer />
    </>
  );
}

export default AboutUs;
