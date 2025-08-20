import React, { useState } from "react";
import axios from "axios";
import "./User.css";

const UserRegister = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobileNumber: "",
    address: "",
    roleId: 1, // Default role is User
    roleName: "USER", // Default role name
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (e) => {
    const roleId = Number(e.target.value);
    const roleName =
      roleId === 1
        ? "USER"
        : roleId === 2
        ? "VENDOR"
        : roleId === 3
        ? "FARMER"
        : "EXPERT";

    setFormData({ ...formData, roleId, roleName });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/users", formData);
      alert("User registered successfully!");
    } catch (error) {
      alert("Error while registering user");
      console.error(error);
    }
  };

  return (
    <div className="user-container">
      <h2>User Registration</h2>
      <form className="user-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="mobileNumber"
          placeholder="Mobile Number"
          value={formData.mobileNumber}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <select name="roleId" value={formData.roleId} onChange={handleRoleChange}>
          <option value={1}>User</option>
          <option value={2}>Vendor</option>
          <option value={3}>Farmer</option>
          <option value={4}>Expert</option>
        </select>

        <button type="submit" className="user-btn">
          Register
        </button>
      </form>
      <div className="user-link">
        <a href="/login">Already have an account? Login</a>
      </div>
    </div>
  );
};

export default UserRegister;
