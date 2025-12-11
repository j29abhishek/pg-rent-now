import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import "../css/footer.css"; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-section about">
        <h4>About Us</h4>
         <p>
            Rent Now is a student-driven platform dedicated to simplifying PG and rental property bookings. 
            We aim to connect property owners and tenants with trust and transparency.
          </p>
      </div>

      <div className="footer-section links">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/service">Services</a></li>
          <li><a href="/contactus">Contact</a></li>
          <li><a href="/about">About</a></li>
        </ul>
      </div>

      <div className="footer-section social">
        <h4>Follow Us</h4>
        <div className="social-icons">
          <a href="#"><FaFacebook /> Facebook</a>
          <a href="#"><FaTwitter /> Twitter</a>
          <a href="#"><FaInstagram /> Instagram</a>
        </div>
      </div>

       <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Rent Now | Created by <strong>Abhishek Jaiswal</strong>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
