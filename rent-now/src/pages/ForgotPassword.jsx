import React, { useState } from "react";
import axios from "axios";
import "../css/authentication.css";
import { Link, useNavigate } from "react-router-dom"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate(); 

  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2001/forgot-password", { email });
      setMessage(res.data.message);

      // ✅ Optionally pass email to VerifyOtp page
      setTimeout(() => {
        navigate("/verify-reset-otp", { state: { email } }); 
      }, 1000);
    } catch (err) {
      setMessage(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-form-heading">
          <div className="back-to-home">
            <Link to="/">
              <FontAwesomeIcon icon={faArrowLeftLong} className="f-18" />
            </Link>
          </div>
          <h2>Forgot Password</h2>
        </div>
        <form className="auth-form" onSubmit={handleSendOtp}>
          <div className="auth-inputs">
            <div className="auth-input">
              <label>Email <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="message">{message}</div>
          <button type="submit" className="submit-button">
            Send OTP
          </button>
        </form>
        <div className="toggle-form">
          <p>
            Remembered your password? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
