import React, { useState } from 'react';
import { Link } from 'react-router-dom';
const UserProfile = ({userInfo,getInitials}) => {

  console.log(userInfo)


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
        <Link to="/user-dashboard/settings">  <button className="quick-link">Settings</button></Link>
      
      </div>


    </div>
  );
};

export default UserProfile;
