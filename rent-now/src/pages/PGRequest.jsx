import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/admindashboard.css";
import BackToDashboard from "../components/BackToDashboard";

const PGRequest = () => {
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [pgRequests, setPgRequests] = useState([]);

  useEffect(() => {
    fetchAllRequests();
  }, []);

  const fetchAllRequests = () => {
    axios
      .get("http://localhost:2001/getPgRequests")
      .then((res) => setPgRequests(res.data.allRequests))
      .catch((err) => console.error("Error fetching PG requests:", err));
  };

  const handleSearch = () => {
    if (!searchText.trim()) {
      fetchAllRequests();
      return;
    }

    const regex = new RegExp(searchText, "i");
    const filtered = pgRequests.filter(
      (pg) =>
        regex.test(pg.pgname) ||
        regex.test(pg.owner) ||
        regex.test(pg.city) ||
        regex.test(pg.contact) ||
        regex.test(pg.address)
    );
    setPgRequests(filtered);
  };

  const handleDateFilter = () => {
    if (!fromDate || !toDate) return fetchAllRequests();

    const from = new Date(fromDate);
    const to = new Date(toDate);
    to.setHours(23, 59, 59, 999);

    const filtered = pgRequests.filter((pg) => {
      const created = new Date(pg.createdAt);
      return created >= from && created <= to;
    });
    setPgRequests(filtered);
  };

  const handleAccept = (id) => {
    axios
      .put(`http://localhost:2001/updatePgData/${id}`, { pgStatus: "verified" })
      .then(() => fetchAllRequests())
      .catch((err) => console.error("Error accepting PG:", err));
  };

  const handleReject = (id) => {
    axios
      .delete(`http://localhost:2001/deletePg/${id}`)
      .then(() => fetchAllRequests())
      .catch((err) => console.error("Error rejecting PG:", err));
  };

  return (
    <div className="admin-listing-page">
      <div className="admin-listing-header">
        <div className="admin-listing-title">
          <BackToDashboard />
          <h3>PG LISTING REQUESTS</h3>
        </div>
        <div className="admin-listing-subtext">
          Here are all the PG requests submitted by owners
        </div>
      </div>

      <div className="admin-listing-filter-option">
        <div className="admin-listing-search">
          <input
            type="text"
            placeholder="Search by PG Name, Owner, City"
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
              <th>PG Name</th>
              <th>Owner</th>
              <th>City</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pgRequests.length ? (
              pgRequests.map((pg, index) => (
                <tr key={pg._id || index}>
                  <td>{index + 1}</td>
                  <td>{pg.pgname}</td>
                  <td>{pg.owner}</td>
                  <td>{pg.city}</td>
                  <td>{pg.contact}</td>
                  <td>{pg.address}</td>
                  <td>{pg.pgStatus || "pending"}</td>
                  <td>{new Date(pg.createdAt).toLocaleDateString("en-IN")}</td>
                  <td>
                    <button
                      onClick={() => handleAccept(pg._id)}
                      className="accept-button"
                      style={{ marginRight: "5px" }}
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleReject(pg._id)}
                      className="reject-button gray"
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={{ textAlign: "center" }}>
                  No PG requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PGRequest;
