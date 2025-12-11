import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisV } from "@fortawesome/free-solid-svg-icons";
import "../css/admindashboard.css";

const PGRequestTable = () => {
  const [pgRequest, setPgRequest] = useState([]);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [modalPG, setModalPG] = useState(null); // For View modal
  const dropdownRef = useRef();

  useEffect(() => {
    fetchPgRequests();
  }, []);

  const fetchPgRequests = () => {
    axios
      .get("http://localhost:2001/getPgRequests")
      .then((res) => {
        setPgRequest(res.data.latestRequests);
      })
      .catch((error) => {
        console.error("Error fetching PGs:", error);
        setPgRequest([]);
      });
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleDropdown = (id) => {
    setOpenDropdownId((prevId) => (prevId === id ? null : id));
  };

  const handleView = (pg) => {
    setModalPG(pg);
    setOpenDropdownId(null);
  };

  const handleApprove = (id) => {
    axios
      .put(`http://localhost:2001/updatePgData/${id}`, { pgStatus: "verified" })
      .then(() => fetchPgRequests())
      .catch((err) => console.error("Error approving PG:", err));
    setOpenDropdownId(null);
  };

  const handleReject = (id) => {
    axios
      .delete(`http://localhost:2001/deletePg/${id}`)
      .then(() => fetchPgRequests())
      .catch((err) => console.error("Error rejecting PG:", err));
    setOpenDropdownId(null);
  };

  const closeModal = () => setModalPG(null);

  return (
    <div className="latest-pg-listing-request">
      <table>
        <thead>
          <tr>
            <th>S. No.</th>
            <th>PG Name</th>
            <th>City</th>
            <th>Address</th>
            <th>Owner Contact</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {pgRequest.map((pg, index) => (
            <tr key={pg._id || index}>
              <td>{index + 1}</td>
              <td>{pg.pgname}</td>
              <td>{pg.city}</td>
              <td>{pg.address}</td>
              <td>{pg.contact}</td>
              <td>{pg.pgtype}</td>
              <td ref={dropdownRef}>
                <FontAwesomeIcon
                  icon={faEllipsisV}
                  className="action-menu-icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleDropdown(pg._id);
                  }}
                />
                {openDropdownId === pg._id && (
                  <ul className="dropdown-menu">
                    <li onClick={() => handleView(pg)}>View</li>
                    <li onClick={() => handleApprove(pg._id)}>Approve</li>
                    <li onClick={() => handleReject(pg._id)}>Reject</li>
                  </ul>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for Viewing PG */}
      {modalPG && (
        <div className="pg-request-modal-overlay" onClick={closeModal}>
          <div
            className="pg-request-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{modalPG.pgname}</h2>
            <div className="pg-request-modal-details">
              <p>
                <strong>Owner:</strong> {modalPG.owner}
              </p>

               <p>
                <strong>Rent:</strong> {modalPG.rent}
              </p>
              <p>
                <strong>City:</strong> {modalPG.city}
              </p>
              <p>
                <strong>Address:</strong> {modalPG.address}
              </p>
              <p>
                <strong>Contact:</strong> {modalPG.contact}
              </p>
              <p>
                <strong>Type:</strong> {modalPG.pgtype}
              </p>
              <p>
                <strong>Status:</strong> {modalPG.pgStatus || "pending"}
              </p>
              <p>
                <strong>Created At:</strong>{" "}
                {new Date(modalPG.createdAt).toLocaleString("en-IN")}
              </p>
            </div>
            <button className="pg-request-modal-close" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PGRequestTable;
