import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../cssfiles/signup.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Signup() {
  const [formData, setFormData] = useState({
    biopic: "",
    username: "",
    age: "",
    email: "",
    password: "",
    conformpass: "",
  });

  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const goto = useNavigate()
  const avatars = [
    "Mackenzie", "Wyatt", "Easton", "Adrian", "Emery", "Brian", "Liam", "Vivian",
    "Destiny", "Avery", "Chase", "Aidan", "Liliana", "Caleb", "Andrea", "Sadie",
    "Jade", "Nolan", "Eden", "Oliver"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectAvatar = (seed) => {
    const avatarUrl = `https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}`;
    setFormData((prev) => ({ ...prev, biopic: avatarUrl }));
    setShowAvatarPicker(false); // close popup after selecting
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (
      !formData.username ||
      !formData.age ||
      !formData.email ||
      !formData.password ||
      !formData.conformpass
    ) {
      alert("Fill the form first ❌");
      return;
    }

    if (formData.password !== formData.conformpass) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      await fetch("http://localhost:5000/db/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      goto("/")
      alert("Signup Done ✅ Please log in");
      setFormData({
        biopic: "",
        username: "",
        age: "",
        email: "",
        password: "",
        conformpass: "",
      });
    
    } catch (error) {
      console.log(error);
      alert("Sorry 😢 Server error, please try later");
    }
  };

  return (
    <>
    <Navbar />

    <div className="signup-container">
      <h2>Signup</h2>

      {/* Bio Pic Placeholder */}
      <div
        className="biopic-placeholder"
        onClick={() => setShowAvatarPicker(true)}
      >
        {formData.biopic ? (
          <img src={formData.biopic} alt="Selected Avatar" className="biopic-img" />
        ) : (
          <span className="plus-icon">+</span>
        )}
      </div>

      {/* Avatar Popup */}
      {showAvatarPicker && (
        <div className="avatar-popup">
          <h3>Select Your Avatar</h3>
          <div className="avatar-grid">
            {avatars.map((seed, index) => {
              const avatarUrl = `https://api.dicebear.com/9.x/adventurer/svg?seed=${seed}`;
              return (
                <img
                  key={index}
                  src={avatarUrl}
                  alt={seed}
                  onClick={() => selectAvatar(seed)}
                  className="avatar-img"
                />
              );
            })}
          </div>
          <button
            className="close-btn"
            onClick={() => setShowAvatarPicker(false)}
          >
            Close
          </button>
        </div>
      )}

      {/* Signup Form */}
      <input
        type="text"
        name="username"
        placeholder="Enter your name"
        value={formData.username}
        onChange={handleChange}
      />
      <input
        type="number"
        name="age"
        placeholder="Enter your age"
        value={formData.age}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Enter your password"
        value={formData.password}
        onChange={handleChange}
      />
      <input
        type="password"
        name="conformpass"
        placeholder="Confirm your password"
        value={formData.conformpass}
        onChange={handleChange}
      />

      <button onClick={handleSignup}>Signup</button>

      <p>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </div>
    
    <Footer />
    </>
  );
}

export default Signup;
