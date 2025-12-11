import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../css/authentication.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

const VerifyOTP = () => {
  const [formData, setFormData] = useState({ email: "", otp: "" });
  const [message, setMessage] = useState("");
  const [timer, setTimer] = useState(60); // OTP expiry countdown
  const [resendActive, setResendActive] = useState(false); // Resend button state
  const [resendDelay, setResendDelay] = useState(10); // Resend countdown

  const navigate = useNavigate();

  // Countdown for OTP expiry
  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(countdown);
  }, []);

  // Resend button enable after 10 seconds
  useEffect(() => {
    if (!resendActive) {
      const resendCountdown = setInterval(() => {
        setResendDelay((prev) => {
          if (prev > 1) return prev - 1;
          setResendActive(true);
          clearInterval(resendCountdown);
          return 0;
        });
      }, 1000);
    }
  }, [resendActive]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2001/verify-reset-otp", formData);
      setMessage(res.data.message);
      setTimeout(() => navigate("/reset-password"), 1500);
    } catch (err) {
      setMessage(err.response?.data?.message || "Invalid OTP");
    }
  };

  const handleResend = async () => {
    try {
      const res = await axios.post("http://localhost:2001/forgot-password", {
        email: formData.email,
      });
      setMessage(res.data.message);
      setTimer(60); // Reset OTP timer
      setResendDelay(10); // Reset resend timer
      setResendActive(false); // Disable resend again
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to resend OTP");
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
          <h2>Verify OTP</h2>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-inputs">
            <div className="auth-input">
              <label>Email <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-input">
              <label>OTP <span className="required">*</span></label>
              <input
                type="text"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="message">{message}</div>

          <div className="otp-timer">
            OTP expires in: <strong>{timer}</strong> seconds
          </div>

          <button type="submit" className="submit-button">
            Verify OTP
          </button>

          <div className="resend-section">
            {resendActive ? (
              <button type="button" onClick={handleResend} className="resend-button">
                Resend OTP
              </button>
            ) : (
              <p>Resend OTP in {resendDelay} sec</p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default VerifyOTP;
