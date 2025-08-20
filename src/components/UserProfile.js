import React from "react";
import "./User.css";

const UserProfile = () => {
  const email = localStorage.getItem("userEmail") || "guest@example.com";

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userEmail");
    window.location.href = "/login";
  };

  return (
    <div className="user-profile">
      <h3>User Profile</h3>
      <div className="user-details">
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Role:</strong> USER</p>
      </div>
      <button className="user-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default UserProfile;
