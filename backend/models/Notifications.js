const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["pgListing", "booking", "system"],
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  relatedId: {
    type: String, // optional
  },
  isRead: {
    type: Boolean,
    default: false,
  },
  forRole: {
    type: String,
    enum: ["owner", "student","admin"],
    default: "owner",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("notifications", notificationSchema);
