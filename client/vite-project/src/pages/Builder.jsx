import React, { useEffect, useState } from "react";
import "../cssfiles/builder.css";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLocation } from "react-router-dom";

function Builder() {
  const [step, setStep] = useState(1);
  const [getuseremail, setGetuseremail] = useState()
  // Add this state at the top inside your component
  const [newSkill, setNewSkill] = useState("");
   const [loading, setLoading] = useState(false);

  const goto = useNavigate()
const location = useLocation();
  const [resumedata, setResumedata] = useState({
    resbiopic: "",
    linkedin: "",
    github: "",
    builname: "",
    address: "",
    email: "",
    primaryedu: "",
    preuniedu: "",
    preuniedupercentage: "",
    uniedu: "",
    uniedupercentage: "",
    Achevment: "",
    jobrole: "",
    compname: "",
    experence: "",
    hobbie: "",
    skills: [],
  });

  // skillsData.js
  const allSkills = [
    // --- Technical & IT ---
    "JavaScript", "React", "Node.js", "Express", "MongoDB",
    "HTML", "CSS", "Python", "Django", "Java", "Spring Boot",
    "SQL", "C++", "TypeScript", "Git", "Docker", "Kubernetes",
    "AWS", "Azure", "Google Cloud", "REST APIs", "GraphQL",
    "Machine Learning", "Deep Learning", "Data Science",
    "Artificial Intelligence", "Cybersecurity", "Blockchain",
    "UI/UX Design", "Figma", "Adobe XD",

    // --- Management & Business ---
    "Project Management", "Agile", "Scrum", "Kanban",
    "Team Leadership", "Business Strategy",
    "Financial Analysis", "Risk Management",
    "Marketing Strategy", "Digital Marketing",
    "Sales", "Negotiation", "Customer Relationship Management",

    // --- Engineering & Science ---
    "Electrical Engineering", "Mechanical Engineering",
    "Civil Engineering", "Chemical Engineering",
    "Biotechnology", "Physics", "Mathematics",
    "Statistics", "Environmental Science",
    "Research & Development", "Lab Analysis",

    // --- Creative & Soft Skills ---
    "Public Speaking", "Problem Solving",
    "Critical Thinking", "Collaboration",
    "Communication", "Creativity",
    "Adaptability", "Time Management",
    "Emotional Intelligence", "Leadership",
  ];

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resbiopic" && files && files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setResumedata((prev) => ({ ...prev, resbiopic: reader.result }));
      };
      reader.readAsDataURL(files[0]); // convert to Base64
    } else {
      setResumedata((prev) => ({ ...prev, [name]: value }));
    }
  };



  const toggleSkill = (skill) => {
    setResumedata((prev) => {
      const skills = prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill];
      return { ...prev, skills };
    });
  };

  const handelsubmit = async () => {
    if (
      !resumedata.resbiopic ||
      !resumedata.linkedin ||
      !resumedata.github ||
      !resumedata.builname ||
      !resumedata.address ||
      !resumedata.email ||
      !resumedata.primaryedu ||
      !resumedata.preuniedu ||
      !resumedata.preuniedupercentage ||
      !resumedata.uniedu ||
      !resumedata.uniedupercentage ||
      !resumedata.Achevment ||
      !resumedata.jobrole ||
      !resumedata.compname ||
      !resumedata.experence ||
      !resumedata.hobbie
    ) {
      alert("Fill All The Details");
      return;
    }

    try {
         const method = location.state?.resume ? "PUT" : "POST";
             const url = location.state?.resume
      ? `http://localhost:5000/db/resbuild/${resumedata.email}`
      : "http://localhost:5000/db/resbuild";
         await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resumedata),
      });

      alert(method === "PUT" ? "Resume Updated!" : "Resume Built!");
   
      setResumedata({
        resbiopic: "",
        linkedin: "",
        github: "",
        builname: "",
        address: "",
        email: "",
        primaryedu: "",
        preuniedu: "",
        preuniedupercentage: "",
        uniedu: "",
        uniedupercentage: "",
        Achevment: "",
        jobrole: "",
        compname: "",
        experence: "",
        hobbie: "",
      });
      goto("/preview")
    } catch (error) {
      console.log(error);
      alert("Server down, please try after some time");
    }
  };

  const fetchuseremail = async () => {

    try {
      const userdetail = await fetch("http://localhost:5000/db/getuserdetails", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        // body: JSON.stringify({ email }),
      });
      const gotuseremail = await userdetail.json()
      setGetuseremail(gotuseremail)
    } catch (err) {
      console.log(err);
      alert("Server down, please try after some time");
    }
  }


  useEffect(() => {
    fetchuseremail()
  }, [])

  useEffect(() => {
    if (getuseremail?.email) {
      setResumedata(prev => ({ ...prev, email: getuseremail.email }))
    }
  }, [getuseremail])


  useEffect(() => {
     if (location.state?.resume) {
      setResumedata(location.state.resume)
     }
  }, [location.state])
  

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);



  const askyourai = async (field) => {
  setLoading(true)

    try {

      const response = await fetch("http://localhost:5000/db/askai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ field, data: resumedata })

      })
      
      
      const result = await response.json();
      setResumedata(p => ({ ...p, [field]: result.text }));
      alert("got it here is your prompt")
        setLoading(false)
      
    } 
    catch (error) {
      console.error(error);
      alert("AI is not responding. Try again.");
    }
  }

  return (
    <>  <Navbar />
      <div className="headdiv"><h1 className="head">Create Your Resume</h1></div>


      <div className="builder-container">

        {step === 1 && (
          <div className="step step-1">
            <label className="label">
              Set Your Sweet Bio Pic For Your Resume
              <input
                className="input-file"
                name="resbiopic"
                onChange={handleChange}
                type="file"
              />
            </label>

            <label className="label">
              Enter your LinkedIn link
              <input
                className="input-text"
                name="linkedin"
                onChange={handleChange}
                value={resumedata.linkedin}
                type="url"
                required
                placeholder="https://exampleuser/linkedin.com"
              />
            </label>

            <label className="label">
              Enter your GitHub link
              <input
                className="input-text"
                name="github"
                onChange={handleChange}
                value={resumedata.github}
                type="url"
                required
                placeholder="https://github.com/example"
              />
            </label>

            <button className="btn btn-next" onClick={nextStep}>
              Next
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="step step-2">
            <label className="label">
              Enter Your Name
              <input
                className="input-text"
                type="text"
                required
                name="builname"
                value={resumedata.builname}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </label>

            <label className="label">
              Enter Your Address
              <input
                className="input-text"
                type="text"
                required
                name="address"
                value={resumedata.address}
                onChange={handleChange}
                placeholder="Enter your address"
              />
            </label>

            <label className="label">
              Enter Your Email
              <input
                className="input-text"
                type="email"
                value={resumedata.email}
                readOnly
              />

            </label>

            <button className="btn btn-back" onClick={prevStep}>
              Back
            </button>
            <button className="btn btn-next" onClick={nextStep}>
              Next
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="step step-3">
            <label className="label">
              Enter Your Primary Education details
              <textarea
                className="textarea"
                required
                name="primaryedu"
                value={resumedata.primaryedu}
                onChange={handleChange}
                placeholder="Enter Your school name"
              />
            </label>

            <label className="label">
              Enter Your Pre-University Education details
              <textarea
                className="textarea"
                required
                name="preuniedu"
                value={resumedata.preuniedu}
                onChange={handleChange}
                placeholder="Enter Your college name"
              />
              <input
                className="input-number"
                type="number"
                required
                name="preuniedupercentage"
                value={resumedata.preuniedupercentage}
                onChange={handleChange}
                placeholder="Enter Your Pre-University Percentage"
              />
            </label>

            <button className="btn btn-back" onClick={prevStep}>
              Back
            </button>
            <button className="btn btn-next" onClick={nextStep}>
              Next
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="step step-4">
            <label className="label">
              Enter Your University Education details
              <textarea
                className="textarea"
                required
                name="uniedu"
                value={resumedata.uniedu}
                onChange={handleChange}
                placeholder="Enter Your college name"
              />
              <input
                className="input-number"
                type="number"
                required
                name="uniedupercentage"
                value={resumedata.uniedupercentage}
                onChange={handleChange}
                placeholder="Enter Your University Percentage/Grade"
              />
            </label>

            <button className="btn btn-back" onClick={prevStep}>
              Back
            </button>
            <button className="btn btn-next" onClick={nextStep}>
              Next
            </button>
          </div>
        )}

        {step === 5 && (
          <div className="step step-5">
            <label className="label">
              Say Your Achievements
              <textarea
                className="textarea"
                required
                name="Achevment"
                value={resumedata.Achevment}
                onChange={handleChange}
                placeholder="Enter your Achievements"
              />
            </label>

            {/* ✅ Ask AI Button */}
            <button
              type="button"
              className="btn btn-ai"
              onClick={() => askyourai("Achevment")}
            >
             { loading ?"Data is been fetching ":" Ask AI ✨"}
            </button>

            <button className="btn btn-back" onClick={prevStep}>Back</button>
            <button className="btn btn-next" onClick={nextStep}>Next</button>
          </div>
        )}


        {step === 6 && (
          <div className="step step-6">
            <label className="label">
              Enter Your Experience details
              <input
                className="input-text"
                type="text"
                required
                name="jobrole"
                value={resumedata.jobrole}
                onChange={handleChange}
                placeholder="Enter Your job role"
              /> 
              <button
              type="button"
              className="btn btn-ai"
              onClick={() => askyourai("Experience")}
            >
            { loading ?"Data is been fetching ":" Ask AI ✨"}
            </button>
              <input
                className="input-text"
                type="text"
                required
                name="compname"
                value={resumedata.compname}
                onChange={handleChange}
                placeholder="Enter Your company name"
              />
              <input
                className="input-number"
                type="number"
                required
                name="experence"
                value={resumedata.experence}
                onChange={handleChange}
                placeholder="No of Years of Experience"
              />
            </label>
           
            <button className="btn btn-back" onClick={prevStep}>
              Back
            </button>
            <button className="btn btn-next" onClick={nextStep}>
              Next
            </button>
          </div>
        )}

        {/* ✅ Step 7: Skills Selection */}
        {/* ✅ Step 7: Skills Selection */}
        {step === 7 && (
          <div className="step step-7">
            <h2>Select Your Skills</h2>

            {/* Predefined Skills */}
            <div className="skills-container">
              {allSkills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  className={`skill-btn ${resumedata.skills.includes(skill) ? "selected" : ""
                    }`}
                  onClick={() => toggleSkill(skill)}
                >
                  {skill}
                </button>
              ))}
            </div>

            {/* ✅ Custom Skill Input */}
            <div className="custom-skill-box">
              <input
                type="text"
                className="input-text"
                placeholder="Add your own skill"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-add"
                onClick={() => {
                  if (newSkill.trim() && !resumedata.skills.includes(newSkill)) {
                    setResumedata((prev) => ({
                      ...prev,
                      skills: [...prev.skills, newSkill.trim()],
                    }));
                    setNewSkill(""); // clear input
                  }
                }}
              >
                Add
              </button>
            </div>

            {/* ✅ Show Selected Skills */}
            <div className="selected-skills">
              {resumedata.skills.map((skill, idx) => (
                <span key={idx} className="selected-skill">
                  {skill}
                </span>
              ))}
            </div>
       
            <button className="btn btn-back" onClick={prevStep}>
              Back
            </button>
            <button className="btn btn-next" onClick={nextStep}>
              Next
            </button>
          </div>
        )}

        {/* ✅ Step 8: Hobbies */}
        {step === 8 && (
          <div className="step step-8">
            <label className="label">
              Enter Your Hobbies
              <textarea
                className="textarea"
                required
                name="hobbie"
                value={resumedata.hobbie}
                onChange={handleChange}
                placeholder="Enter your hobbies"
              />
            </label>
            <button
              type="button"
              className="btn btn-ai"
              onClick={() => askyourai("hobbie")}
            >
            { loading ?"Data is been fetching ":" Ask AI ✨"}
            </button>
            <button className="btn btn-back" onClick={prevStep}>
              Back
            </button>
            <button className="btn btn-submit" onClick={handelsubmit}>
              Submit your details
            </button>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Builder;
