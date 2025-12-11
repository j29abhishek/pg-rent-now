const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  bookingId: String,
  userId: String,
  pgId: String,
  paymentId: String,
  orderId: String,
  signature: String,
  amount: Number,
  status: String,
}, { timestamps: true }); // ✅ Automatically adds createdAt and updatedAt

module.exports = mongoose.model('payments', paymentSchema);
