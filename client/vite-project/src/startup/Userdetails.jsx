import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../cssfiles/userdetails .css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LoadingPage from "../pages/loding";
function Userdetails() {
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // credentials passed from login page
  const { email, password } = location.state || {};

  const getUser = async () => {
    try {
      // request specific user details from backend
      const response = await fetch("http://localhost:5000/db/getuserdetails", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        navigate("/"); // invalid user → go back to login
        return;
      }

      const data = await response.json();
      setUser(data); // set the user returned by backend
    } catch (error) {
      console.log(error);
      alert("Error fetching user from server");
    }
  };

 const logout = async () => {
  try {
    const response = await fetch("http://localhost:5000/db/logout", {
      method: "POST",
      credentials: "include",
    });

    if (response.ok) {
      alert("Logged out successfully!");
      navigate("/"); // send user back to login
    } else {
      alert("Logout failed");
    }
  } catch (error) {
    console.log(error);
    alert("Error contacting server");
  }
};


  useEffect(() => {

    getUser();

  }, []);

  if (!user) return <h2 className="loading"> <LoadingPage /> </h2>;

  return (
    <>
      <Navbar />
      <div className="user-container">
        <div className="user-card">
          <h1 className="welcome-text">
            {user.username} <span>— Welcome To Rebulek</span>
          </h1>

          {/* Avatar */}
          <div className="avatar-wrapper">
            {user.biopic ? (
              <img
                src={
                  user.biopic.startsWith("http")
                    ? user.biopic
                    : user.biopic.startsWith("data:")
                      ? user.biopic
                      : `http://localhost:5000/${user.biopic}`
                }
                alt="User Avatar"
                className="avatar"
              />
            ) : (
              <p className="no-avatar">No Avatar Uploaded</p>
            )}
          </div>

          {/* User Info */}
          <div className="user-info">
            <p><strong>Name:</strong> {user.username}</p>
            <p><strong>Age:</strong> {user.age}</p>
            <p><strong>Email:</strong> {user.email}</p>

          </div>

          <div className="footer-text">
            <span>🚀 Resume made easy, Job Made Possible</span>
          </div>
          <button type="button" className="logoutbtn" onClick={logout}>Logout</button>
  </div>
      </div>
      <Footer />
    </>
  );
}

export default Userdetails;
