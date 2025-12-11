// /src/pages/UserDashboard.jsx
import React, { useState, useEffect,useRef } from "react";
import "../css/dashboard.css";
import { Link, Routes, Route, useNavigate } from "react-router-dom"; // ✅
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faHouse,
  faGear,
  faRightFromBracket,
  faMagnifyingGlass,
  faWallet,
  faCartShopping,
  faUser,
  faArrowLeftLong,
  faBars,
  faTimes,
  faFileAlt 
} from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import BookingPaymentTable from "../components/BookingPaymentTable";
import UserProfile from "./UserProfile"; // ✅ Import profile page
import UserSettings from "./UserSettings";
import {
  UserBookingsHistory,
  UserPaymentHistory,
} from "../components/UserDashboardHistory"; // 👈 import both components

const UserDashboard = () => {
  const [userInfo, setUserInfo] = useState({});
  const [pg, setPg] = useState({});
  const [bookings, setBookings] = useState([]);
  const [payments, setPayments] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const previousCountRef = useRef(0);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavLinkClick = () => {
    if (window.innerWidth < 1150) {
      setIsOpen(false);
    }
  };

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
        console.log(res.data);
      })
      .catch((error) => {
        console.log("Token error", error);
      });
  }, []);

  useEffect(() => {
    checkUnreadCount();

    const interval = setInterval(checkUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [userInfo.userType]);


  const checkUnreadCount = async () => {
    try {
      console.log(userInfo.userType)
      const countRes = await axios.get(
        `http://localhost:2001/unread-notification-count?forRole=${userInfo.userType}`
      );
      const newCount = countRes.data.count;

      setUnreadCount(newCount);
      previousCountRef.current = newCount;
    } catch (err) {
      console.error("Error checking unread count:", err);
    }
  };

  useEffect(() => {
    if (!userInfo._id) return;

    const fetchAllUserData = async () => {
      try {
        const [pgRes, bookingsRes, paymentsRes] = await Promise.all([
          axios.get(`http://localhost:2001/getPgByUserId/${userInfo._id}`),
          axios.get(`http://localhost:2001/getBookingByUserID/${userInfo._id}`),
          axios.get(`http://localhost:2001/getPaymentByUserId/${userInfo._id}`),
        ]);

        if (pgRes.data && pgRes.data.length > 0) {
          setPg(pgRes.data[0]);
        }

        setBookings(bookingsRes.data || []);
        setPayments(paymentsRes.data || []);
      } catch (error) {
        console.error("Error fetching user-related data", error);
      }
    };

    fetchAllUserData();
  }, [userInfo._id]);

  const getInitials = (fullName) => {
    if (!fullName) return "";
    const names = fullName.trim().split(" ");
    const first = names[0]?.charAt(0).toUpperCase() || "";
    const last =
      names.length > 1 ? names[names.length - 1].charAt(0).toUpperCase() : "";
    return first + last;
  };

  const handleLogout = () => {
    localStorage.clear(); // ✅ Clear token and other user data
    navigate("/login"); // ✅ Redirect to login page
  };

  return (
    <div className="user-dashboard">
      {/* Navbar */}
      <div className="user-navbar">
        <div className="brand-and-menu">
          <div className="hamburger" onClick={toggleMenu}>
            <FontAwesomeIcon
              icon={isOpen ? faTimes : faBars}
              className="tree-bar-line"
            />
          </div>
          <div className="user-dash-brand">Rent Now</div>
        </div>

        <div className="user-and-notification">
          <Link to="/notifications" className="user-notification">
            <div className="user-notification-count">{unreadCount}</div>
            <span>
              <FontAwesomeIcon icon={faBell} className="bell-icon" />
            </span>
          </Link>
          <div className="dashboard-user">
            <div className="dashboard-user-icon">
              {getInitials(userInfo.username)}
            </div>
            <div className="dashboard-user-name">
              {userInfo.username || "User"}
            </div>
          </div>
        </div>
      </div>

      <div className="user-dashboard-container">
        {/* Sidebar */}
        <div className={`dashboard-sidebar ${isOpen ? "show-sidebar" : ""}`}>
          <Link to="/user-dashboard" onClick={handleNavLinkClick}>
            <div className="dashboard-header">
              <FontAwesomeIcon icon={faArrowLeftLong} /> Dashboard
            </div>
          </Link>

          <div className="sidebar-links">
            <Link to="/" onClick={handleNavLinkClick}>
              <FontAwesomeIcon icon={faHouse} />
              Home
            </Link>
            <Link to="/user-dashboard/profile" onClick={handleNavLinkClick}>
              <FontAwesomeIcon icon={faUser} />
              Profile
            </Link>

             <Link to="/frequently-ask-question" onClick={handleNavLinkClick}>
             <FontAwesomeIcon icon={faFileAlt} />
             Complaint
            </Link>
            <Link to="/user-dashboard/settings" onClick={handleNavLinkClick}>
              <FontAwesomeIcon icon={faGear} />
              Settings
            </Link>
            <button onClick={handleLogout} className="logout-btn">
              <FontAwesomeIcon icon={faRightFromBracket} /> Logout
            </button>
          </div>
        </div>

        {/* Right Side Content (Dynamic) */}
        <div className="user-dash-main-content">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <div className="hello-user">
                    <h2>Hello, {userInfo.username || "User"}</h2>
                    <p>Here's your latest booking and rent summary.</p>
                  </div>

                  <div className="user-quick-links">
                    <Link to="/pg-filter">
                      <button className="quick-link">
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                        Find PG
                      </button>
                    </Link>

                    <Link to="/user-dashboard/users-payments">
                      <button className="quick-link">
                        <FontAwesomeIcon icon={faWallet} />
                        Payments
                      </button>
                    </Link>

                    <Link to="/user-dashboard/users-bookings">
                      <button className="quick-link">
                        <FontAwesomeIcon icon={faCartShopping} />
                        My Bookings
                      </button>
                    </Link>
                  </div>

                
                  <div className="users-room-details">
                    <h3>Your PG/Room details</h3>
                    {pg && pg.pgname ? (
                      <div className="users-pg-room-details">
                        <div className="pg-image">
                          <img src={`http://localhost:2001/${pg.images[1]}`} alt={pg.pgname} />
                        </div>
                        <div className="pg-details">
                          <p>
                            <strong>PG Name:</strong> {pg.pgname}
                          </p>
                          <p>
                            <strong>Location:</strong> {pg.address}, {pg.city}
                          </p>
                          <p>
                            <strong>Price:</strong> ₹{pg.rent} / month
                          </p>
                          <p>
                            <strong>Room Type:</strong> {pg.pgtype}
                          </p>
                          <p>
                            <strong>Booking Date:</strong> 23/07/2025
                          </p>
                          <p>
                            <strong>Contact:</strong> {pg.contact}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p style={{ padding: "10px", color: "gray" }}>
                        No active PG booking found.
                      </p>
                    )}
                  </div>

                  <BookingPaymentTable
                    bookings={bookings}
                    payments={payments}
                  />
                </>
              }
            />

            <Route
              path="profile"
              element={
                <UserProfile userInfo={userInfo} getInitials={getInitials} />
              }
            />
            <Route path="settings" element={<UserSettings />} />
            <Route path="users-bookings" element={<UserBookingsHistory />} />
            <Route path="users-payments" element={<UserPaymentHistory />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
