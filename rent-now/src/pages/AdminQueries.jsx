import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/admindashboard.css"; // use the same template css
import BackToDashboard from "../components/BackToDashboard";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

const AdminQueries = () => {
  const [queries, setQueries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchQueries = async () => {
      try {
        const response = await axios.get(
          `http://localhost:2001/contactus?search=${searchTerm}`
        );
        setQueries(response.data);
      } catch (err) {
        console.error("Error fetching queries:", err);
      }
    };

    fetchQueries();
  }, [searchTerm]);

  return (
    <div className="admin-listing-page">
      {/* Header */}
      <div className="admin-listing-header">
        <div className="admin-listing-title">
          <BackToDashboard />
          <h3>CONTACT QUERIES</h3>
        </div>
        <div className="admin-listing-subtext">
          Here are all the contact queries received
        </div>
      </div>

      {/* Search bar */}
      <div className="admin-listing-filter-option">
        <div className="admin-listing-search">
          <FontAwesomeIcon icon={faSearch} className="search-icon" />
          <input
            type="text"
            placeholder="Search by Name, Email, City..."
            className="filter-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="admin-listing-table-wrapper">
        <table className="admin-listing-table">
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>City</th>
              <th>Type</th>
              <th>Message</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {queries.length ? (
              queries.map((item, index) => (
                <tr key={item._id || index}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.mobile}</td>
                  <td>{item.city}</td>
                  <td>{item.enquiryType}</td>
                  <td>{item.message}</td>
                  <td>{new Date(item.createdAt).toLocaleString("en-IN")}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center" }}>
                  No queries found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminQueries;
