import React, { useState } from 'react';
import axios from 'axios';
import "../css/contact.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';

const ContactUs = () => {
     const [formData, setFormData] = useState({
          name: '',
          email: '',
          mobile: '',
          city: '',
          enquiryType: '',
          message: '',
     });

     const [errors, setErrors] = useState({});

     const handleChange = (e) => {
          const { name, value } = e.target;

          if (name === "mobile" && !/^\d{0,10}$/.test(value)) return; // allow only 0-10 digits

          setFormData({ ...formData, [name]: value });
     };

     const validate = () => {
          const newErrors = {};
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          const wrongGmailList = [
               "gmal.com",
               "gmial.com",
               "gnail.com",
               "gmail.con",
               "gmai.com",
               "gmaill.com",
               "g-mail.com"
          ];

          if (!formData.name.trim()) newErrors.name = "Name is required";

          if (!formData.email.trim()) {
               newErrors.email = "Email is required";
          } else if (!emailRegex.test(formData.email)) {
               newErrors.email = "Invalid email";
          } else {
               const emailDomain = formData.email.split("@")[1];
               if (wrongGmailList.includes(emailDomain)) {
                    newErrors.email = "Please check your Gmail spelling";
               }
          }

          if (!formData.mobile.trim()) newErrors.mobile = "Mobile is required";
          else if (formData.mobile.length !== 10) newErrors.mobile = "Mobile must be 10 digits";

          if (!formData.city.trim()) newErrors.city = "City is required";
          if (!formData.enquiryType) newErrors.enquiryType = "Select enquiry type";
          if (!formData.message.trim()) newErrors.message = "Message is required";

          setErrors(newErrors);
          return Object.keys(newErrors).length === 0;
     };

     const handleSubmit = async (e) => {
          e.preventDefault();

          if (!validate()) return;

          try {
               const response = await axios.post("http://localhost:2001/contactus", formData);
               alert("Message Sent Successfully!");
               setFormData({
                    name: '',
                    email: '',
                    mobile: '',
                    city: '',
                    enquiryType: '',
                    message: '',
               });
               setErrors({});
          } catch (error) {
               alert("Failed to send message. Please try again later.");
          }
     };

     return (
          <>
               <Navbar />

               <div className="contact-container">
                    <h2>Contact Us</h2>
                    <p>Please feel free to contact us for any PG booking-related issues, complaints, or support you need while moving to your booked PG.</p>

                    <div className="contact-content-wrapper">
                         <div className="contact-info">
                              <div className="info-block">
                                   <FontAwesomeIcon icon={faLocationDot} className="contact-icon" />
                                   <div>
                                        <h4>ADDRESS</h4>
                                        <p>Rent Now Regional Office House No. 101, Shanti Vihar Colon Near Civic Centre Road Durg, Chhattisgarh – 491001 India</p>
                                   </div>
                              </div>

                              <div className="info-block">
                                   <FontAwesomeIcon icon={faPhone} className="contact-icon" />
                                   <div>
                                        <h4>PHONE</h4>
                                        <p>+91-8939654691</p>
                                   </div>
                              </div>

                              <div className="info-block">
                                   <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
                                   <div>
                                        <h4>EMAIL</h4>
                                        <p>rentnow.pg@gmail.com</p>
                                   </div>
                              </div>
                         </div>

                         {/* Contact Form */}
                         <form className="contact-form" onSubmit={handleSubmit}>
                              <div className="row">
                                   <div className="input-group">
                                        <input
                                             type="text"
                                             name="name"
                                             placeholder="Name"
                                             value={formData.name}
                                             onChange={handleChange}
                                        />
                                        {errors.name && <span className="error">{errors.name}</span>}
                                   </div>

                                   <div className="input-group">
                                        <input
                                             type="email"
                                             name="email"
                                             placeholder="Email"
                                             value={formData.email}
                                             onChange={handleChange}
                                        />
                                        {errors.email && <span className="error">{errors.email}</span>}
                                   </div>
                              </div>

                              <div className="row">
                                   <div className="input-group">
                                        <input
                                             type="text"
                                             name="mobile"
                                             placeholder="Mobile"
                                             value={formData.mobile}
                                             onChange={handleChange}
                                        />
                                        {errors.mobile && <span className="error">{errors.mobile}</span>}
                                   </div>

                                   <div className="input-group">
                                        <input
                                             type="text"
                                             name="city"
                                             placeholder="City"
                                             value={formData.city}
                                             onChange={handleChange}
                                        />
                                        {errors.city && <span className="error">{errors.city}</span>}
                                   </div>
                              </div>


                              <div className="row">
                                   <select
                                        name="enquiryType"
                                        value={formData.enquiryType}
                                        onChange={handleChange}
                                   >
                                        <option value="">---Select---</option>
                                        <option value="Booking">PG Booking</option>
                                        <option value="Complaint">Complaint</option>
                                        <option value="Support">Support</option>
                                   </select>
                              </div>
                              {errors.enquiryType && <span className="error">{errors.enquiryType}</span>}

                              <textarea
                                   name="message"
                                   placeholder="Message"
                                   rows="4"
                                   value={formData.message}
                                   onChange={handleChange}
                              ></textarea>
                              {errors.message && <span className="error">{errors.message}</span>}

                              <button type="submit">Send</button>
                         </form>
                    </div>
               </div>

               <Footer />
          </>
     );
};

export default ContactUs;
