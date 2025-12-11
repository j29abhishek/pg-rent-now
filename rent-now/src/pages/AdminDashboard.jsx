import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/adminDashboard.css";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWallet,
  faShoppingCart,
  faBuildingColumns,
  faPlus,
  faHouseCircleCheck,
  faCircleCheck,
  faBell,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import PGRequestTable from "../components/PGRequestTable";
const AdminDashboard = () => {
  const [userCount, setUserCount] = useState(0);
  const [userInfo, setUserInfo] = useState({});
  const [ownerCount, setOwnerCount] = useState(0);
  const [todayPgCount, setTodayPgCount] = useState(0);
  const [pgCount, setPgCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const previousCountRef = useRef(0);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:2001/user-info", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUserInfo(res.data);
      })
      .catch((error) => {
        console.log("Token Error", error);
      });
  }, []);

  useEffect(() => {
    checkUnreadCount();

    const interval = setInterval(checkUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [userInfo.userType]);

  const getInitials = (fullName) => {
    if (!fullName) return "";
    const names = fullName.trim().split(" ");
    const first = names[0]?.charAt(0).toUpperCase() || "";
    const last =
      names.length > 1 ? names[names.length - 1].charAt(0).toUpperCase() : "";
    return first + last;
  };

  const checkUnreadCount = async () => {
    try {
      console.log(userInfo.userType);
      const countRes = await axios.get(
        `http://localhost:2001/unread-notification-count?forRole=${userInfo.userType}`
      );
      const newCount = countRes.data.count;
      setUnreadCount(newCount);
      previousCountRef.current = newCount;
    } catch (error) {
      console.error("Error checking unread count:", err);
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:2001/getAllUsers")
      .then((res) => {
        if (res.data.success) {
          setUserCount(res.data.count);
          setOwnerCount(res.data.ownerCount);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch users:", error);
      });
  });

  useEffect(() => {
    axios
      .get("http://localhost:2001/getPgCounts")
      .then((res) => {
        if (res.data.success) {
          setPgCount(res.data.pgCount);
          setTodayPgCount(res.data.todayPgCount); // new state
        }
      })
      .catch((error) => {
        console.error("Error fetching PG count", error);
      });
  }, []);
  // Runs only once on mount

  // number formatter as per international system
  const formatNumber = (num) => {
    return new Intl.NumberFormat("en", {
      notation: "compact",
      compactDisplay: "short",
    }).format(num);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-navbar">
        <div className="admin-menu-and-brand">
          <div className="admin-menu-icon"></div>
          <div className="admin-dashboard-brand">RENT NOW</div>
        </div>
        <div className="notification-and-admin">
          <Link to="/notifications" className="admin-notifications">
            <div className="admin-notification-count">
              {unreadCount < 9 ? unreadCount : "9+"}
            </div>
            <FontAwesomeIcon icon={faBell} className="bell-icon" />
          </Link>
          <div className="admin-information">
            <div className="admin-icon">{getInitials(userInfo.username)}</div>
            <div className="admin-name">{userInfo.username || "User"}</div>
          </div>
        </div>
      </div>
      <div className="admin-dashboard-main-container">
        <div className="admin-dashboard-sidebar">
          <div className="admin-sidebar-links">
            <Link>Dashboard</Link>
            <Link to="/all-pg-listed">PG Listings</Link>
            <Link to="/users-list">Users</Link>
            <Link to="/owners-list">Owners</Link>
            <Link to="/complaints">Complaints</Link>
            <Link to="/notifications">Notifications</Link>
            <Link to="/user-setting">Settings</Link>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </div>
        <div className="admin-dashboard-content">
          <div className="admin-dashboard-statistics">
            <div className="admin-stats">
              <span>{formatNumber(userCount)}</span>
              <p>Total Users</p>
            </div>
            <div className="admin-stats">
              <span>{formatNumber(ownerCount)}</span>
              <p>Onwers</p>
            </div>
            <div className="admin-stats">
              <span>{formatNumber(pgCount)}</span>
              <p>PG Listed</p>
            </div>
            <div className="admin-stats">
              <span>{formatNumber(todayPgCount)}</span>
              <p>Today's Requests</p>
            </div>
          </div>

          {/* booking and payment  */}

          <div className="admin-important-links">
            <div className="booking-and-payment-check">
              <h3>Booking and Payments</h3>
              <div className="booking-and-payment-links">
                <Link to="/track-bookings" className="bp-link">
                  <FontAwesomeIcon
                    icon={faShoppingCart}
                    className="icons admin-blue"
                  />
                  <p>Bookings</p>
                </Link>
                <Link to="/track-payments" className="bp-link">
                  <FontAwesomeIcon
                    icon={faWallet}
                    className="icons admin-purple"
                  />
                  <p>Payments</p>
                </Link>
              </div>
            </div>

            {/* Features  */}
            <div className="add-features-link">
              <h3>Add Features</h3>
              <div className="add-feature-to-rn">
                <Link to="/add-faq" className="bp-link">
                  <FontAwesomeIcon
                    icon={faPlus}
                    className="icons admin-green"
                  />
                  <p>Add FAQ</p>
                </Link>
                <Link className="bp-link">
                  <FontAwesomeIcon
                    icon={faBuildingColumns}
                    className="icons admin-orange-red"
                  />
                  <p>Add Colleges</p>
                </Link>
                <Link to="/addnewpg" className="bp-link">
                  <FontAwesomeIcon
                    icon={faHouseCircleCheck}
                    className="icons admin-yellow"
                  />
                  <p>Add PG</p>
                </Link>

                <Link to="/pg-request" className="bp-link">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="icons admin-green"
                  />
                  <p>PG Request</p>
                </Link>

                <Link to="/queries" className="bp-link">
                 <FontAwesomeIcon icon={faEnvelope} className="icon-blue" />
                  <p>View Queries</p>
                </Link>
              </div>
            </div>
          </div>

          {/* latest pg Listings */}
          <div className="latest-pg-request">
            <h3>Latest PG requests</h3>
            <PGRequestTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
