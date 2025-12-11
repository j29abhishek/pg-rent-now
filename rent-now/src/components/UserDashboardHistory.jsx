import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/dashboard.css";

// Booking Component
export const UserBookingsHistory = () => {
  const [userInfo, setUserInfo] = useState({});
  const [bookings, setBookings] = useState([]);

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
        console.log("Token error", error);
      });
  }, []);

  useEffect(() => {
    if (!userInfo._id) return;

    axios
      .get(`http://localhost:2001/getBookingByUserID/${userInfo._id}`)
      .then((res) => setBookings(res.data || []))
      .catch((err) => console.error("Error fetching bookings", err));
  }, [userInfo._id]);

  return (
    <div className="user-history-page">
      <h3>Booking History</h3>
      <table className="my-bookings-table">
        <thead>
          <tr>
            <td>S.No</td>
            <td>Name</td>
            <td>Booking Date</td>
            <td>Price</td>
          </tr>
        </thead>
        <tbody>
          {bookings.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", color: "gray" }}>
                No bookings found
              </td>
            </tr>
          ) : (
            bookings.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.userName}</td>
                <td>{new Date(item.createdAt).toLocaleString()}</td>
                <td>₹{item.amount}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

// Payment Component
export const UserPaymentHistory = () => {
  const [userInfo, setUserInfo] = useState({});
  const [payments, setPayments] = useState([]);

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
        console.log("Token error", error);
      });
  }, []);

  useEffect(() => {
    if (!userInfo._id) return;

    axios
      .get(`http://localhost:2001/getPaymentByUserId/${userInfo._id}`)
      .then((res) => setPayments(res.data || []))
      .catch((err) => console.error("Error fetching payments", err));
  }, [userInfo._id]);

  return (
    <div className="user-history-page">
      <h3>Payment History</h3>
      <table className="my-payments-table">
        <thead>
          <tr>
            <td>S.No</td>
            <td>Transaction ID</td>
            <td>Payment Date</td>
            <td>Amount</td>
          </tr>
        </thead>
        <tbody>
          {payments.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: "center", color: "gray" }}>
                No payments found
              </td>
            </tr>
          ) : (
            payments.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item._id}</td>
                <td>{new Date(item.createdAt).toLocaleString()}</td>
                <td>₹{item.amount}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
