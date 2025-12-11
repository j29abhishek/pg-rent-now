import React, { useEffect, useState } from "react";
import axios from "axios";
import BackToDashboard from "../components/BackToDashboard";
import "../css/admindashboard.css";

const UserListings = () => {
  const [searchText, setSearchText] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:2001/getAllUsers")
      .then((res) => {
        setUsers(res.data.data); // ✅ Use `data` property
      })
      .catch((error) => {
        console.error("Error fetching users, ", error);
      });
  }, []);

  const handleSearch = () => {
    axios
      .get("http://localhost:2001/searchListedUsers", {
        params: { query: searchText },
      })
      .then((res) => {
        setUsers(res.data.data); // ✅ Use `data` property
      })
      .catch((err) => console.error("Search Error:", err));
  };

  return (
    <div className="admin-listing-page">
      <div className="admin-listing-header">
        <div className="admin-listing-title">
          <BackToDashboard />
          <h3>ALL Users</h3>
        </div>
        <div className="admin-listing-subtext">
          Here is the all users registered to Rent Now
        </div>
      </div>

      <div className="admin-listing-filter-option">
        <div className="admin-listing-search">
          <input
            type="text"
            placeholder="Search by Name, Gmail, Contact"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="filter-input"
          />
          <button onClick={handleSearch} className="filter-button">
            Search
          </button>
        </div>
      </div>

      {/* users table  */}
      <div className="admin-listing-table-wrapper">
        <table className="admin-listing-table">
          <thead>
            <tr>
              <th>S. No.</th>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>User Type</th>
            </tr>
          </thead>
          <tbody>
            {users && users.length > 0 ? (
              users.map((user, index) => (
                <tr key={user._id || index}>
                  <td>{index + 1}</td>
                  <td>{user._id}</td>
                  <td>{user.username}</td>
                  <td>{user.email}</td>
                  <td>{user.contact}</td>
                  <td>{user.userType}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="9"
                  style={{ textAlign: "center", padding: "1rem" }}
                >
                  No Users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserListings;
