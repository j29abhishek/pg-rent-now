import React from "react";

const BookingPaymentTable = ({ bookings, payments }) => {
  return (
    <>
      {/* Booking Table */}
      <div className="my-bookings">
        <h3>Booking Details</h3>
        <div className="my-bookings-wrapper">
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
                  <td
                    colSpan="6"
                    style={{ textAlign: "center", color: "gray" }}
                  >
                    No bookings found
                  </td>
                </tr>
              ) : (
                bookings.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td>{item.userName}</td>
                    <td>{new Date(item.createdAt).toLocaleString()}</td>
                    <td>{item.amount}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Table */}
      <div className="my-payments">
        <h3>Payment Details</h3>
        <div className="my-payments-wrapper">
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
                  <td
                    colSpan="4"
                    style={{ textAlign: "center", color: "gray" }}
                  >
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
      </div>
    </>
  );
};

export default BookingPaymentTable;
