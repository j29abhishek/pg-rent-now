import React from 'react';
// import './PaymentSuccess.css'; // optional if styles are separate
import "../css/metastyle.css"
import paymentAnimation from "../assets/payment-success.gif"
import { Link } from 'react-router-dom';

const PaymentSuccess = () => {
  return (
    <div className='payment-success-page'>
      <div className="success-animation">
        <img src={paymentAnimation} alt="" />
      </div>
      <div className="success-payment-message">
        <h2>Payment Successful!</h2>
        <p>Your PG booking is confirmed. Thank you for using Rent Now!</p>
        <Link to="/">  <button className="back-to-home">GO TO HOME</button></Link>
      
      </div>
    </div>
  );
};

export default PaymentSuccess;
