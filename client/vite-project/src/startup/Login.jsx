import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../cssfiles/login.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import LoadingPage from "../pages/loding";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
  if (!email || !password) {
    alert("Please fill in all fields");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/db/loginuser", {
      method: "POST",
       credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Login failed");
      return;
    }

    alert("Login successful ✅");
    navigate("/rebulk")

    setEmail("");
    setPassword("");
    // Example: Save token in localStorage
  

    // Navigate to dashboard (optional)
    // navigate("/dashboard");
  } catch (error) {
    console.log(error);
    alert("Sorry 😢 Server error, please try later");
  }
};


  return (

    <> 
    <Navbar />
  
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Welcome Back 👋</h1>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input-field"
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="input-field"
        />
        <button onClick={handleLogin} className="login-btn">
          Login
        </button>
        <p className="signup-text">
          Don’t have an account? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
    <Footer />
    </>
  );
}

export default Login;
