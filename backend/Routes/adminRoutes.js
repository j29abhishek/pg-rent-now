const express = require("express");
const mongoose = require("mongoose");
const Users = require("../models/Users");
const PgCollections = require("../models/PgCollections");
const Bookings = require("../models/Bookings");
const Payments = require("../models/Payments");
const Contactus = require("../models/Contactus");
const Complaint = require("../models/Complaint");
const College=require("../models/Colleges");

const router = express.Router();

// route to Fetch all users details excluding password
router.get("/getAllUsers", async (req, res) => {
  try {
    // Exclude password field
    const users = await Users.find({ isVerified: true }).select("-password");
    const userCount = await Users.countDocuments();
    const ownerCount = await Users.countDocuments({ userType: "owner" });
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users,
      count: userCount,
      ownerCount,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Unable to fetch users",
    });
  }
});

// route to get all pg owners of rent now
router.get("/getAllOwners", async (req, res) => {
  try {
    const owners = await Users.find({
      userType: "owner",
      isVerified: true,
    }).select("-password");

    res.status(200).json({ success: true, data: owners });
  } catch (error) {
    console.error("Error fetching owners:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

router.get("/getPgCounts", async (req, res) => {
  try {
    const pgCount = await PgCollections.countDocuments();

    // Get today's start and end timestamps
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);

    const todayPgCount = await PgCollections.countDocuments({
      createdAt: { $gte: startOfToday, $lte: endOfToday },
    });

    res.status(200).json({
      success: true,
      pgCount,
      todayPgCount,
    });
  } catch (error) {
    console.error("Error fetching PG count:", error);
    res.status(500).json({
      success: false,
      message: "Server Error: Unable to fetch PG count",
    });
  }
});

router.get("/getPgRequests", async (req, res) => {
  try {
    const requestedPg = await PgCollections.find({
      pgStatus: { $ne: "verified" },
    }).sort({
      createdAt: -1,
    }); // All PG requests
    const latestRequest = await PgCollections.find({
      pgStatus: { $ne: "verified" },
    })
      .sort({ createdAt: -1 })
      .limit(5); // Latest 5 requests

    res.status(200).json({
      success: true,
      allRequests: requestedPg,
      latestRequests: latestRequest,
    });
  } catch (error) {
    console.error("Error fetching PG requests:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

router.get("/searchListedPGs", async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.trim() === "") {
      const allPGs = await PgCollections.find();
      return res.json(allPGs);
    }

    const searchRegex = new RegExp(query, "i");
    const conditions = [
      { pgname: searchRegex },
      { owner: searchRegex },
      { city: searchRegex },
      { contact: searchRegex },
      { address: searchRegex },
    ];

    // ✅ Only include if `query` is a valid ObjectId
    if (mongoose.Types.ObjectId.isValid(query)) {
      conditions.push({ _id: query }, { ownerId: query });
    }

    const results = await PgCollections.find({ $or: conditions });

    res.status(200).json(results);
  } catch (error) {
    console.error("🔴 Search Error:", error);
    res.status(500).json({ message: "Server error in searchListedPGs" });
  }
});

router.get("/filterPGsByDate", async (req, res) => {
  try {
    const { from, to } = req.query;
    if (!from || !to) {
      return res
        .status(400)
        .json({ message: "Both from and to dates required." });
    }

    const fromDate = new Date(from);
    const toDate = new Date(to);
    toDate.setHours(23, 59, 59, 999);

    const results = await PgCollections.find({
      createdAt: {
        $gte: fromDate,
        $lte: toDate,
      },
    });
    res.json(results);
  } catch (error) {
    console.error("Date Filter Error:", error);
    res.status(500).json({ message: "Server error in filterPGsByDate" });
  }
});

// Filter users by search (username, email, contact)
router.get("/searchListedUsers", async (req, res) => {
  try {
    const { query } = req.query;

    // If query is empty, return all verified users
    if (!query || query.trim() === "") {
      const allUsers = await Users.find({ isVerified: true }).select(
        "-password"
      );
      return res.status(200).json({ success: true, data: allUsers });
    }

    const searchRegex = new RegExp(query, "i");

    const conditions = [
      { username: searchRegex },
      { email: searchRegex },
      { contact: searchRegex },
    ];

    const results = await Users.find({
      isVerified: true,
      $or: conditions,
    }).select("-password");

    res.status(200).json({ success: true, data: results });
  } catch (error) {
    console.error("🔴 Search Error:", error);
    res
      .status(500)
      .json({ success: false, message: "Server error in searchListedUsers" });
  }
});

// === BOOKINGS ROUTES ===

// GET all bookings
router.get("/getBookings", async (req, res) => {
  try {
    const bookings = await Bookings.find();
    res.json(bookings);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    res.status(500).json({ error: "Error fetching bookings." });
  }
});

// SEARCH bookings (safe _id check)
// SEARCH bookings (robust version)
router.get("/searchBookings", async (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === "") {
      return res.status(200).json(await Bookings.find());
    }

    const searchRegex = new RegExp(query, "i");
    const conditions = [
      { pgName: { $regex: searchRegex } },
      { userName: { $regex: searchRegex } },
      { status: { $regex: searchRegex } },
    ];

    // Match pgId and userId as string
    conditions.push({ pgId: query }, { userId: query });

    // Match pgId and userId as ObjectId if valid
    if (mongoose.Types.ObjectId.isValid(query)) {
      conditions.push(
        { pgId: new mongoose.Types.ObjectId(query) },
        { userId: new mongoose.Types.ObjectId(query) },
        { _id: new mongoose.Types.ObjectId(query) }
      );
    }

    const bookings = await Bookings.find({ $or: conditions });
    res.status(200).json(bookings);
  } catch (err) {
    console.error("Search Bookings Error:", err);
    res.status(500).json({ error: "Search failed for bookings." });
  }
});

// FILTER bookings by date
router.get("/filterBookingsByDate", async (req, res) => {
  try {
    const { from, to } = req.query;

    const fromDate = new Date(from);
    const toDate = new Date(to);
    toDate.setHours(23, 59, 59, 999); // include entire 'to' day

    const bookings = await Bookings.find({
      createdAt: {
        $gte: fromDate,
        $lte: toDate,
      },
    });

    res.json(bookings);
  } catch (err) {
    console.error("Date Filter Bookings Error:", err);
    res.status(500).json({ error: "Date filter failed for bookings." });
  }
});

// === PAYMENTS ROUTES ===

// GET all payments
router.get("/getPayments", async (req, res) => {
  try {
    const payments = await Payments.find();
    res.json(payments);
  } catch (err) {
    console.error("Error fetching payments:", err);
    res.status(500).json({ error: "Error fetching payments." });
  }
});

// SEARCH payments (safe _id check, IDs stored as strings)
router.get("/searchPayments", async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || query.trim() === "") {
      const allPayments = await Payments.find();
      return res.json(allPayments);
    }

    const regex = new RegExp(query, "i"); // For partial/case-insensitive matches

    const conditions = [
      { paymentId: query }, // exact string match
      { bookingId: query }, // exact string match
      { userId: query }, // exact string match
      { pgId: query }, // exact string match
      { orderId: { $regex: regex } }, // partial match
      { signature: { $regex: regex } }, // partial match
      { status: { $regex: regex } }, // partial match
    ];

    // Only search by document _id if it's a valid ObjectId
    if (mongoose.Types.ObjectId.isValid(query)) {
      conditions.push({ _id: query });
    }

    const payments = await Payments.find({ $or: conditions });

    res.status(200).json(payments);
  } catch (err) {
    console.error("Search Payments Error:", err);
    res.status(500).json({ error: "Search failed for payments." });
  }
});

// FILTER payments by date
router.get("/filterPaymentsByDate", async (req, res) => {
  try {
    const { from, to } = req.query;

    const fromDate = new Date(from);
    const toDate = new Date(to);
    toDate.setHours(23, 59, 59, 999); // include entire 'to' day

    const payments = await Payments.find({
      createdAt: {
        $gte: fromDate,
        $lte: toDate,
      },
    });

    res.json(payments);
  } catch (err) {
    console.error("Date Filter Payments Error:", err);
    res.status(500).json({ error: "Date filter failed for payments." });
  }
});

// POST /contactus
router.post("/contactus", async (req, res) => {
  const { name, email, mobile, city, enquiryType, message } = req.body;

  // Check for missing fields
  if (!name || !email || !mobile || !city || !enquiryType || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    // Create new contact message
    const newMessage = new Contactus({
      name,
      email,
      mobile,
      city,
      enquiryType,
      message,
    });

    // Save to DB
    await newMessage.save();

    res.status(201).json({ message: "Message received successfully." });
  } catch (error) {
    console.error("Error saving message:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

router.get("/contactus", async (req, res) => {
  try {
    const search = req.query.search?.toLowerCase() || "";

    const filter = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
            { city: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const messages = await Contactus.find(filter).sort({ createdAt: -1 }); // newest first
    res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching contact messages:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Complaint model post routes

router.post("/complaints", async (req, res) => {
  const { name, email, mobile, city, enquiryType, message } = req.body;

  if (!name || !email || !mobile || !city || !enquiryType || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const newComplaint = new Complaint({
      name,
      email,
      mobile,
      city,
      enquiryType,
      message,
    });
    await newComplaint.save();
    res.status(201).json({ message: "Complaint submitted successfully" });
  } catch (err) {
    console.error("Error saving complaint:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/admin/complaints", async (req, res) => {
  try {
    const complaints = await Complaint.find();
    res.status(200).json(complaints);
  } catch (err) {
    console.error("Error fetching complaints:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.put("/markread/:id", async (req, res) => {
  try {
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    res.status(200).json(updatedComplaint);
  } catch (err) {
    console.error("Error updating complaint:", err);
    res.status(500).json({ error: "Server error" });
  }
});

//accept the pg or reject the pg request

// ✅ Accept PG request (update status to verified)
router.put("/updatePgData/:id", async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Status is required" });

    const pg = await PgCollections.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!pg) return res.status(404).json({ message: "PG not found" });

    res.status(200).json({ success: true, message: "PG status updated", data: pg });
  } catch (err) {
    console.error("Error updating PG status:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Reject PG request (delete PG)
router.delete("/deletePg/:id", async (req, res) => {
  try {
    const pg = await PgCollections.findByIdAndDelete(req.params.id);
    if (!pg) return res.status(404).json({ message: "PG not found" });

    res.status(200).json({ success: true, message: "PG request rejected and removed" });
  } catch (err) {
    console.error("Error deleting PG:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


// add college 
// Save College
router.post("/saveCollegename", async (req, res) => {
  try {
    const { collegeName, collegeCity } = req.body;

    if (!collegeName || !collegeCity) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // optional: prevent duplicate
    const existing = await College.findOne({ collegeName, collegeCity });
    if (existing) {
      return res.status(400).json({ success: false, message: "College already exists" });
    }

    const newCollege = new College({ collegeName, collegeCity });
    await newCollege.save();

    res.status(201).json({
      success: true,
      message: "College added successfully",
      data: newCollege,
    });
  } catch (error) {
    console.error("Error saving college:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// Get All Colleges
router.get("/getCollegename", async (req, res) => {
  try {
    const colleges = await College.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: colleges });
  } catch (error) {
    console.error("Error fetching colleges:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});


module.exports = router;
