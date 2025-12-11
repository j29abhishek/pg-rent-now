import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/admindashboard.css";
import BackToDashboard from "../components/BackToDashboard";

const DetailsOfBooking = () => {
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:2001/getBookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.error("Error fetching bookings:", err));
  }, []);

  const handleSearch = () => {
    axios
      .get("http://localhost:2001/searchBookings", {
        params: { query: searchText },
      })
      .then((res) => setBookings(res.data))
      .catch((err) => console.error("Search Error:", err));
  };

  const handleDateFilter = () => {
    axios
      .get("http://localhost:2001/filterBookingsByDate", {
        params: { from: fromDate, to: toDate },
      })
      .then((res) => setBookings(res.data))
      .catch((err) => console.error("Date Filter Error:", err));
  };

  return (
    <div className="admin-listing-page">
      <div className="admin-listing-header">
        <div className="admin-listing-title">
          <BackToDashboard />
          <h3>PAYMENTS DETAILS</h3>
        </div>
        <div className="admin-listing-subtext">
          Here are all the bookings made
        </div>
      </div>

      <div className="admin-listing-filter-option">
        <div className="admin-listing-search">
          <input
            type="text"
            placeholder="Search by Booking ID, User ID, PG Name"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="filter-input"
          />
          <button onClick={handleSearch} className="filter-button">
            Search
          </button>
        </div>
        <div className="admin-listing-date-filter">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="filter-date"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="filter-date"
          />
          <button onClick={handleDateFilter} className="filter-button gray">
            Apply Date Filter
          </button>
        </div>
      </div>

      <div className="admin-listing-table-wrapper">
        <table className="admin-listing-table">
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Booking ID</th>
              <th>User ID</th>
              <th>PG Name</th>
              <th>Amount (₹)</th>
              <th>Status</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length ? (
              bookings.map((item, index) => (
                <tr key={item._id || index}>
                  <td>{index + 1}</td>
                  <td>{item._id}</td>
                  <td>{item.userId}</td>
                  <td>{item.pgName}</td>
                  <td>{item.amount}</td>
                  <td>{item.status}</td>
                  <td>
                    {new Date(item.createdAt).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center" }}>
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DetailsOfBooking;
