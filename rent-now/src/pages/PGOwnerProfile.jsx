import React, { useState } from "react";
import { useEffect } from "react";
import "../css/dashboard.css";
import axios from "axios";
const PGOwnerProfile = () => {
    const [userInfo,setUserInfo]=useState({});
  // getting logged-in user info
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:2001/user-info", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setUserInfo(res.data);
        console.log(res.data);
      })
      .catch((error) => {
        console.log("Token error", error);
      });
  }, []);

  // set initials for the user icon
  const getInitials = (fullName) => {
    if (!fullName) return "";
    const names = fullName.trim().split(" ");
    const first = names[0]?.charAt(0).toUpperCase() || "";
    const last =
      names.length > 1 ? names[names.length - 1].charAt(0).toUpperCase() : "";
    return first + last;
  };

  return (
    <div className="user-profile-page">
      <div className="user-profile-header">
        <h2>User Profile</h2>
        <p>Manage your personal details and keep your account up to date.</p>
      </div>

      <div className="profile-card">
        <div className="user-profile-icon">
          <div className="user-icon">{getInitials(userInfo.username)}</div>
        </div>
        <div className="user-profile-details">
          <h2>User Information</h2>
          <p>Name: {userInfo.username}</p>
          <p>Contact: {userInfo.contact}</p>
          <p>Email: {userInfo.email}</p>
        </div>
      </div>

      <div className="p-quick-links">
        <p>If you want to change your details go to settings</p>
        <button className="quick-link">Settings</button>
      </div>
    </div>
  );
};

export default PGOwnerProfile;
