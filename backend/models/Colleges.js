// models/Colleges.js
const mongoose = require("mongoose");

const collegeSchema = new mongoose.Schema(
  {
    collegeName: { type: String, trim: true },
    collegeCity: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("College", collegeSchema);
