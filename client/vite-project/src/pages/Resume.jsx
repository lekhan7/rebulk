import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../cssfiles/resume.css"; // ✅ import CSS
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import LoadingPage from "./loding";

function Resume({state,...props}) {  // ✅ removed { resume }
  const resumeRef = useRef();
  const [user, setUser] = useState(null);
  const [resume, setResume] = useState(null); // ✅ keep this
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const getUserAndResume = async () => {
    try {
      const response = await fetch("http://localhost:5000/db/getuserdetails", {
        method: "POST",
        credentials: "include",
      });

      if (response.status === 401) {
        navigate("/login");
        return;
      }

      if (!response.ok) throw new Error("Failed to fetch user");

      const data = await response.json();
      setUser(data);

      const resumeRes = await fetch(
        `http://localhost:5000/db/resume/${data.email}`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      if (resumeRes.ok) {
        const resumeData = await resumeRes.json();
        setResume(resumeData);
      } else {
        setResume(null);
      }
    } catch (error) {
      console.error(error);
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserAndResume();
  }, []);

  const handleDownload = async () => {
    alert("downoalding pls wait")
    const element = resumeRef.current;
    const canvas = await html2canvas(element, { scale: 2 }); // ✅ higher quality
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("MyResume.pdf");
  };

  if (loading) return <h2 className="loading"> <LoadingPage /> </h2>;
  if (!user) return <h2 className="loading">No user found. Please login.</h2>;

  return (
    <>
      <Navbar />
      <div className="resume-container">
        {resume ? (
          <div className="resume-layout" ref={resumeRef}> 
            {/* ✅ attach ref here */}
            {/* Left Sidebar */}
            <aside className="resume-sidebar">
              {resume.resbiopic && (
                <img
                  src={resume.resbiopic}
                  alt="Profile"
                  className="resume-pic"
                />
              )}
              <h1 className="resume-name">{resume.builname}</h1>
              <p className="resume-role">{resume.jobrole}</p>

              <div className="resume-contact">
                <h3>Contact</h3>
                <p>Email: {resume.email}</p>
                <p>Address: {resume.address}</p>
                <a href={resume.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={resume.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </aside>

            {/* Right Main Section */}
            <main className="resume-main">
              <section>
                <h2>About Me</h2>
                <p>
                  Hi, I am <strong>{resume.builname}</strong>, passionate about{" "}
                  <strong>{resume.jobrole}</strong>. I bring{" "}
                  <strong>{resume.experence} years</strong> of hands-on
                  experience at <strong>{resume.compname}</strong>, and I am
                  constantly looking to learn and grow in my career.
                </p>
              </section>

              <section>
                <h2>Education</h2>
                <ul>
                  <li>
                    I completed my <strong>Primary education</strong> at{" "}
                    {resume.primaryedu}.
                  </li>
                  <li>
                    I pursued my <strong>Pre-University studies</strong> at{" "}
                    {resume.preuniedu} with a score of{" "}
                    {resume.preuniedupercentage}%.
                  </li>
                  <li>
                    I graduated from <strong>{resume.uniedu}</strong> with{" "}
                    {resume.uniedupercentage}% marks, which shaped my technical
                    and professional skills.
                  </li>
                </ul>
              </section>

              <section>
                <h2>Achievements</h2>
                <p>
                 {resume.Achevment}
                 
                </p>
              </section>

              <section>
                <h2>Experience</h2>
                <p>
                 <strong>{resume.jobrole}</strong> {" "}
                  <strong>{resume.compname}</strong> {" "}
                  <strong>{resume.experence} </strong>
        
                </p>
              </section>

              {/* Skills Section */}
              {resume.skills && (
                <section>
                  <h2>Skills</h2>
                  <ul>
                    {Array.isArray(resume.skills)
                      ? resume.skills.map((skill, index) => (
                          <li key={index}>{skill}</li>
                        ))
                      : <li>{resume.skills}</li>}
                  </ul>
                </section>
              )}

              <section>
                <h2>Hobbies & Interests</h2>
                <p>
                  {resume.hobbie}
                  
                </p>
              </section>
            </main>
          </div>
        ) : (
          <p className="no-resume">No resume found. Please build one.</p>
        )}
      </div>

      {/* ✅ Download Button (outside the ref container so it won’t appear in PDF) */}
      <div className="download-container">
        <button onClick={handleDownload} className="dwnloadbtn">
          ⬇️ Download Resume
        </button>

<div className="edit-container">
  <button 
    onClick={() => navigate("/builder", { state: { resume } })} 
    className="editbtn"
  >
    ✏️ Edit Resume
  </button>
</div>

      </div>

      <Footer />
    </>
  );
}

export default Resume;
