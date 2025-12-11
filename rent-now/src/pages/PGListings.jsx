import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/admindashboard.css";
import BackToDashboard from "../components/BackToDashboard";

const PGListings = () => {
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [pg, setPg] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:2001/getPgData")
      .then((res) => {
        setPg(res.data);
      })
      .catch((error) => {
        console.log("Error in fetching PG data:", error);
      });
  }, []);

  const handleSearch = () => {
    axios
      .get("http://localhost:2001/searchListedPGs", {
        params: { query: searchText },
      })
      .then((res) => {
        setPg(res.data);
      })
      .catch((err) => console.error("Search Error:", err));
  };

  const handleDateFilter = () => {
    axios
      .get("http://localhost:2001/filterPGsByDate", {
        params: { from: fromDate, to: toDate },
      })
      .then((res) => {
        setPg(res.data);
      })
      .catch((err) => console.error("Date Filter Error:", err));
  };

  return (
    <div className="admin-listing-page">
      <div className="admin-listing-header">
        <div className="admin-listing-title">
          <BackToDashboard />
          <h3>PG LISTED</h3>
        </div>
        <div className="admin-listing-subtext">
          Here is the all pg listed in the Rent now
        </div>
      </div>

      {/* Filter Bar */}
      <div className="admin-listing-filter-option">
        <div className="admin-listing-search">
          <input
            type="text"
            placeholder="Search by Name, PG ID, Owner ID, etc..."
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

      {/* PG Table */}
      <div className="admin-listing-table-wrapper">
        <table className="admin-listing-table">
          <thead>
            <tr>
              <th>S.No.</th>
              <th>PG ID</th>
              <th>PG Name</th>
              <th>Owner</th>
              <th>Owner ID</th>
              <th>Contact</th>
              <th>City</th>
              <th>Rent (₹)</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {pg && pg.length > 0 ? (
              pg.map((item, index) => (
                <tr key={item._id || index}>
                  <td>{index + 1}</td>
                  <td>{item._id}</td>
                  <td>{item.pgname}</td>
                  <td>{item.owner}</td>
                  <td>{item.ownerId}</td>
                  <td>{item.contact}</td>
                  <td>{item.city}</td>
                  <td>{item.rent}</td>
                  <td>
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleDateString("en-IN", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                        })
                      : "-"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="9"
                  style={{ textAlign: "center", padding: "1rem" }}
                >
                  No PGs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PGListings;
