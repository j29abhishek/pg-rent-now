import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Menubar from "./Menubar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes ,faUser } from "@fortawesome/free-solid-svg-icons";
import '../css/components.css'
import UserLocation from "./UserLocation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    // only for student
    const type = localStorage.getItem("userType");
    setIsLoggedIn(!!token);
    setUserType(type);
}, []);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userType");
    setIsLoggedIn(false);
    setUserType(null);
    navigate("/login"); // or "/"
  };
  return (
    <div className="navbar">

      <div className="logo">
        <div className="hamburger" onClick={toggleMenu}>
          <FontAwesomeIcon icon={isOpen ? faTimes : faBars} className="tree-bar-line" />
        </div>
        <h2>RENT NOW</h2>
        <UserLocation />
      </div>
      <div className="navbar-links">
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/">About</Link>
          </li>
          <li>
            <Link to="/contactus">Contact Us</Link>
          </li>
          <li>
            <Link to="/frequently-ask-question">FAQs</Link>
          </li>
          <li>
            <Link to="/">Category</Link>
          </li>
        </ul>
        <div className="login-signup">
          {isLoggedIn ? (
            <>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
               {userType === "student" && (
                <Link to="/user-dashboard" className="dashboard-link">
                  Dashboard
                </Link>
              )}
              

              {(userType === "owner") && (
                <Link to="/pg-owner-dashboard" className="dashboard-icon-link" title="Dashboard">
                  <FontAwesomeIcon icon={faUser} size="lg" />
                 
                </Link>
              )}

              {(userType === "admin") && (
                <Link to="/admin-dashboard" className="dashboard-icon-link" title="Dashboard">
                  <FontAwesomeIcon icon={faUser} size="lg" />
                 
                </Link>
              )}
            </>
          ) : (
            <>
              <Link to="/signup" className="sign-up">Sign up</Link>
              <Link to="/login" className="login-btn">Login</Link>
            </>
          )}
        </div>

      </div>
    </div>

  );
};

export default Navbar;
