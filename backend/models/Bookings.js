const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: String,
  pgId: String,
  pgName: String,
  amount: Number,
  status: {
    type: String,
    default: "pending"
  },
  userName: String,
}, { timestamps: true }); // ✅ Adds createdAt and updatedAt

module.exports = mongoose.model("bookings", bookingSchema);
