import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/contact.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const UserComplaint = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    city: "",
    enquiryType: "Complaint",
    message: "",
  });

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await axios.get("http://localhost:2001/admin/complaints");
      setComplaints(res.data);
    } catch (err) {
      console.error("Error fetching complaints:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:2001/complaints", formData);
      alert("Complaint submitted successfully!");
      setFormData({
        name: "",
        email: "",
        mobile: "",
        city: "",
        enquiryType: "Complaint",
        message: "",
      });
      fetchComplaints();
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to submit complaint.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="contact-container">
        <h2>Complaint Form</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="row">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <input
              type="text"
              name="mobile"
              placeholder="Mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div className="row">
            <select
              name="enquiryType"
              value={formData.enquiryType}
              onChange={handleChange}
              required
            >
              <option value="">Select Complaint Type</option>
              <option value="Room Cleanliness">Room Cleanliness</option>
              <option value="Wi-Fi/Internet Issue">Wi-Fi/Internet Issue</option>
              <option value="Electricity or Water Issue">Electricity or Water Issue</option>
              <option value="Booking Not Confirmed">Booking Not Confirmed</option>
              <option value="Incorrect Booking Details">Incorrect Booking Details</option>
              <option value="Payment Failed">Payment Failed</option>
              <option value="Refund Not Received">Refund Not Received</option>
              <option value="Security or Safety Concern">Security or Safety Concern</option>
              <option value="Staff Behaviour">Staff Behaviour</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <textarea
            name="message"
            placeholder="Your Complaint"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">Submit</button>
        </form>
      </div>
      <Footer />
    </>
  );
};

export default UserComplaint;
