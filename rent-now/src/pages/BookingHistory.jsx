import React from "react";
import { useState, useEffect } from "react";
import "../css/dashboard.css";
import axios from "axios";

const BookingHistory = () => {
  const [userInfo, setUserInfo] = useState({});
  const [pg, setPg] = useState(null);
  const [bookings, setBookings] = useState([]);

  // getting PG information
  useEffect(() => {
    if (!userInfo._id) return;

    const fetchPgInfo = async () => {
      try {
        const response = await axios.post(
          "http://localhost:2001/getPGsByOwner",
          {
            userId: userInfo._id,
          }
        );

        setPg(response.data[0]);
        console.log("PGs by owner:", response.data[0]);
      } catch (err) {
        console.error("Error fetching PGs:", err);
      }
    };

    fetchPgInfo();
  }, [userInfo._id]);

  // getting logged-in user info
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios
      .get("http://localhost:2001/user-info", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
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
    if (!pg || !pg._id) return;

    const fetchBookings = async () => {
      try {
        const res = await axios.get(`http://localhost:2001/get-booking-history/${pg._id}`);
        setBookings(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.log("Error fetching booking data", error);
      }
    };

    fetchBookings();
  }, [pg]);

  return (
    <div className="booking-history-container">
      <div className="booking-history-header">
        <h2>Booking History</h2>
        <p>A complete log of all past bookings made on your PG or Home.</p>
      </div>

      <div className="booking-history-table">
        <table className="latest-bookings">
          <thead>
            <tr>
              <td>S.No</td>
              <td>Booking Id</td>
              <td>Name</td>
              <td>Date</td>
              <td>Price</td>
              <td>User Id</td>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "gray" }}>
                  No bookings found
                </td>
              </tr>
            ) : (
              bookings.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item._id}</td>
                  <td>{item.userName}</td>
                  <td>{new Date(item.createdAt).toLocaleString()}</td>
                  <td>{item.amount}</td>
                  <td>{item.userId}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookingHistory;
