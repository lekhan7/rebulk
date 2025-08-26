// src/components/ProtectedRoute.jsx
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import LoadingPage from "./src/pages/loding";
function ProtectedRoute({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("http://localhost:5000/db/getuserdetails", {
          method: "POST",
          credentials: "include", // 👈 sends cookie with request
        });

        if (res.ok) {
          setIsAuthenticated(true);
        } else {
          alert("Why So Haar!!!  Login First Please")
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return <div><LoadingPage /></div>; // optional spinner
  }

  if (!isAuthenticated) {
    return <Navigate to="/"  />; // redirect to login
  }

  return children; // allow access
}

export default ProtectedRoute;
