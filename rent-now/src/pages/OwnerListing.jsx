import React, { useEffect, useState } from "react";
import axios from "axios";
import BackToDashboard from "../components/BackToDashboard";
import "../css/admindashboard.css";

const OwnerListings = () => {
  const [searchText, setSearchText] = useState("");
  const [owners, setOwners] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:2001/getAllOwners")
      .then((res) => {
        setOwners(res.data.data); // ✅ Use `data` property
      })
      .catch((error) => {
        console.error("Error fetching owners, ", error);
      });
  }, []);

  const handleSearch = () => {
    axios
      .get("http://localhost:2001/searchListedUsers", {
        params: { query: searchText },
      })
      .then((res) => {
        setOwners(res.data.data); // ✅ Use `data` property
      })
      .catch((err) => console.error("Search Error:", err));
  };

  return (
    <div className="admin-listing-page">
      <div className="admin-listing-header">
        <div className="admin-listing-title">
          <BackToDashboard />
          <h3>ALL Owners</h3>
        </div>
        <div className="admin-listing-subtext">
          Here is the list of all PG Owners registered on Rent Now
        </div>
      </div>

      <div className="admin-listing-filter-option">
        <div className="admin-listing-search">
          <input
            type="text"
            placeholder="Search by Name, Email, Contact"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="filter-input"
          />
          <button onClick={handleSearch} className="filter-button">
            Search
          </button>
        </div>
      </div>

      {/* Owners Table */}
      <div className="admin-listing-table-wrapper">
        <table className="admin-listing-table">
          <thead>
            <tr>
              <th>S. No.</th>
              <th>Owner ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            {owners && owners.length > 0 ? (
              owners.map((owner, index) => (
                <tr key={owner._id || index}>
                  <td>{index + 1}</td>
                  <td>{owner._id}</td>
                  <td>{owner.username}</td>
                  <td>{owner.email}</td>
                  <td>{owner.contact}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "1rem" }}>
                  No Owners found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OwnerListings;
