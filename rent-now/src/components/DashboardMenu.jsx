import React from "react";
import "../css/dashboard.css";
import { useEffect,useRef,useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faBell,
  faGear,
  faRightFromBracket,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import axios from "axios";

const DashboardMenu = ({isOpen}) => {
   const previousCountRef = useRef(0);
    const [unreadCount, setUnreadCount] = useState(0);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    // navigate("/login");
  };


  const userType=localStorage.getItem("userType")
  console.log(userType)
  useEffect(() => {
    checkUnreadCount();
  }, []);

  const checkUnreadCount = async () => {
    try {
      const countRes = await axios.get(
        `http://localhost:2001/unread-notification-count?forRole=${userType}`
      );
      const newCount = countRes.data.count;

      setUnreadCount(newCount);
      previousCountRef.current = newCount;
    } catch (err) {
      console.error("Error checking unread count:", err);
    }
  };

  return (
   <div className={`dashboard-menu ${isOpen ? "show-dashboard-menu" : ""}`}>
      <div className="dashboard-header">Dashboard</div>
      <div className="dashboard-menu-links">
        <Link to="/">
          <FontAwesomeIcon icon={faHouse} className="menu-icon-color" />
          Home
        </Link>
        <Link to="/pg-owner-profile">
          <FontAwesomeIcon icon={faUser} className="menu-icon-color" />
          Profile
        </Link>
        <Link to="/user-setting">
          <FontAwesomeIcon icon={faGear} className="menu-icon-color" />
          Setting
        </Link>
        <Link to="/notifications" className="notification">
          <FontAwesomeIcon icon={faBell} className="menu-icon-color" />
          Notification
          <div className="notification-icon">   <div className="">{unreadCount > 9 ? "9+" : (unreadCount ?? 0)}</div></div>
        </Link>
        <Link to="/login" onClick={handleLogout}>
          <FontAwesomeIcon
            icon={faRightFromBracket}
            className="menu-icon-color"
          />
          Logout
        </Link>
      </div>
    </div>
  );
};

export default DashboardMenu;
