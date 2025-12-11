import React, { useEffect, useState } from "react";
import "../css/dashboard.css";
import axios from "axios";

const LatestBooking = ({ pgId }) => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!pgId) return;

      try {
        const res = await axios.get(`http://localhost:2001/get-booking-details/${pgId}`);
        setBookings(res.data || []);
      } catch (error) {
        console.log("Error fetching booking data", error);
      }
    };

    fetchBookings();
  }, [pgId]); // ✅ re-run if pgId changes

  return (
    <div className="latest-booking-table">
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
  );
};

export default LatestBooking;
