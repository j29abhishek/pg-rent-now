const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const router = express.Router();
const PgCollection = require("../models/PgCollections");
const Booking = require("../models/Bookings");
const Payment = require("../models/Payments");
const Notification = require("../models/Notifications");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

//create order
router.post("/create-order", async (req, res) => {
  const { amount, pgId, pgName, userId, userName } = req.body;
  try {
    const booking = await Booking.create({
      pgId,
      pgName,
      userId,
      amount,
      userName,
    });

    console.log("booking", booking._id);
    console.log("amount:", amount);

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: "rcpt_" + booking._id.toString(),
    });

    console.log("order:", order);

    res.status(201).json({ success: true, order, bookingId: booking._id });
  } catch (error) {
    console.error("Order creation failed:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error while creating order" });
  }
});

// verify payment
router.post("/payment/verify", async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    bookingId,
    userId,
  } = req.body;

  try {
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Payment signature mismatch" });
    }

    // Update booking status
    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status: "confirmed" },
      { new: true }
    );

    // console.log(booking.pgName);
    // console.log(booking.userName);
    // console.log(booking._id);

    const notification = new Notification({
      type: "booking",
      message: ` Your PG ${booking.pgName} has been booked by ${booking.userName} for move-in on 2025-07-20.`,
      relatedId: booking._id.toString(),
      forRole: "owner",
    });
    await notification.save();

    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    // Create payment record
    await Payment.create({
      bookingId,
      userId,
      pgId: booking.pgId,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      signature: razorpay_signature,
      amount: booking.amount,
      status: "success",
    });

    res.status(200).json({
      success: true,
      message: "✅ Payment verified and booking confirmed",
    });
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error while verifying payment",
    });
  }
});

module.exports = router;
