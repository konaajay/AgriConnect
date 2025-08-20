import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__logo">AgriConnect</div>
      <ul className="navbar__links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/">Soil Info</Link></li>
        <li><Link to="/">Expert Tips</Link></li>
        <li><Link to="/buyer">Buyer</Link></li>
        <li><Link to="/login" className="navbar__login">Login</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
