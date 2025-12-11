import React from "react";
import { useState, useEffect } from "react";
import "../css/dashboard.css";
import axios from "axios";

const PaymentHistory = () => {
  const [userInfo, setUserInfo] = useState({});
  const [pg, setPg] = useState(null);
  const [payments, setPayments] = useState([]);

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

    const fetchPayments = async () => {
      try {
        const res = await axios.get(`http://localhost:2001/get-payment-history/${pg._id}`);
        setPayments(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.log("Error fetching Payment data", error);
      }
    };

    fetchPayments();
  }, [pg]);

  return (
    <div className="payment-history-container">
      <div className="payment-history-header">
        <h2>Payment History</h2>
        <p>A complete log of all past Payments made on your PG or Home.</p>
      </div>

      <div className="payment-history-table">
        <table className="latest-payment">
          <thead>
            <tr>
              <td>S.No</td>
              <td>Booking ID</td>
              <td>User ID</td>
              <td>PG ID</td>
              <td>Payment ID</td>
              <td>Amount</td>
              <td>Status</td>
              <td>Date</td>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "gray" }}>
                  No Payments found
                </td>
              </tr>
            ) : (
              payments.map((item, index) => (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.bookingId}</td>
                  <td>{item.userId}</td>
                  <td>{item.pgId}</td>
                  <td>{item._id}</td>
                  <td>{item.amount}</td>
                  <td>{item.status}</td>
                  <td>{new Date(item.createdAt).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;
