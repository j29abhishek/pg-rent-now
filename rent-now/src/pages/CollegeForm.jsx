import React, { useState, useEffect } from "react";
import axios from "axios";
import "../css/admindashboard.css"; // ✅ separate CSS

const CollegeForm = () => {
  const [collegeName, setCollegeName] = useState("");
  const [collegeCity, setCollegeCity] = useState("");
  const [colleges, setColleges] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:2001/saveCollegename", {
        collegeName,
        collegeCity,
      });
      alert("College saved successfully!");
      setCollegeName("");
      setCollegeCity("");
      fetchColleges();
    } catch (err) {
      console.error("Error saving college:", err);
    }
  };

  const fetchColleges = async () => {
    try {
      const res = await axios.get("http://localhost:2001/getCollegename");
      setColleges(res.data.data || []);
    } catch (err) {
      console.error("Error fetching colleges:", err);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  return (
    <div className="college-form-container">
      <h2>Add College</h2>
      <form className="college-form" onSubmit={handleSubmit}>
        <div className="college-form-group">
          <label>College Name</label>
          <input
            type="text"
            value={collegeName}
            onChange={(e) => setCollegeName(e.target.value)}
            required
          />
        </div>
        <div className="college-form-group">
          <label>College City</label>
          <input
            type="text"
            value={collegeCity}
            onChange={(e) => setCollegeCity(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="college-submit-btn">
          Save College
        </button>
      </form>

     
    </div>
  );
};

export default CollegeForm;
