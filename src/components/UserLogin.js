import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./User.css";

const UserLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // In real project, call backend for authentication
    if (email && password) {
      localStorage.setItem("userToken", "dummy-token");
      localStorage.setItem("userEmail", email);
      navigate("/profile");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="user-container">
      <h2>User Login</h2>
      <form className="user-form" onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="user-btn">
          Login
        </button>
      </form>
      <div className="user-link">
        <a href="/register">Don't have an account? Register</a>
      </div>
    </div>
  );
};

export default UserLogin;
