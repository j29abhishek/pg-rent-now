import React, { useState } from "react";
import axios from "axios";
import { useNavigate,Link } from "react-router-dom";
import "../css/authentication.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash, faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";


const ResetPassword = () => {
  const [formData, setFormData] = useState({
    email: "",
    newPassword: "",
  });
  const [message, setMessage] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:2001/reset-password", formData);
      setMessage(res.data.message);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to reset password");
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
          <h2>Reset Password</h2>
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
              <label>New Password <span className="required">*</span></label>
              <input
                type={showPass ? "text" : "password"}
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                required
              />
              <div
                className="toggle-password"
                onClick={() => setShowPass((prev) => !prev)}
              >
                <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} />
              </div>
            </div>
          </div>
          <div className="message">{message}</div>
          <button type="submit" className="submit-button">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
