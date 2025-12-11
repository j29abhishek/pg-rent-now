const express = require("express");
const PgCollection = require("../models/PgCollections");
const Booking = require("../models/Bookings");
const Payment = require("../models/Payments");
const Notification = require("../models/Notifications");
const upload = require("../config/uploadImage");
const jwt = require("jsonwebtoken");
const router = express.Router();

//Route to upload PG data with images
router.post("/addpg", upload.array("images", 5), async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const ownerId = decoded.userId;
    const imagePaths = req.files.map((file) => file.path.replace(/\\/g, "/"));
    const pgData = new PgCollection({
      ...req.body,
      images: imagePaths,
      ownerId: ownerId,
      // pgStatus defaults to "not verified" in schema
    });

    const savedPgs = await pgData.save();

    const notification = new Notification({
      type: "pgListing",
      message: `New PG Add request is submitted by ${savedPgs.owner || ""}`,
      relatedId: savedPgs._id,
      forRole: "admin",
    });
    await notification.save();

    res.status(201).json(savedPgs);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Server error while saving PG", error });
  }
});

// router to get data from the database (user/public) - only verified PGs
router.get("/getPgData", async (req, res) => {
  try {
    const pgData = await PgCollection.find({ pgStatus: "verified" }); // ✅ filter verified
    res.status(200).json(pgData);
  } catch (error) {
    res.status(500).json({ message: "Error fetching data:", error });
    console.log(`Error fetching data: ${error}`);
  }
});

//route to get pg from pgID (user/public) - only verified PG
router.get("/getPG/:id", async (req, res) => {
  try {
    const pg = await PgCollection.findOne({
      _id: req.params.id,
      pgStatus: "verified",
    }); // ✅ filter verified
    if (!pg) return res.status(404).json({ message: "PG not found" });
    res.json(pg);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

//applied search filter options for pg-search-by-city (user/public) - only verified PGs
router.get("/filteredPG", async (req, res) => {
  try {
    const { min, max, category, city, roomType, search } = req.query;

    let filter = { pgStatus: "verified" }; // ✅ only verified

    if (city && city !== "All") filter.city = new RegExp("^" + city + "$", "i");
    if (category && category !== "All") filter.pgtype = category;
    if (roomType && roomType !== "All") filter.category = roomType;

    if (min || max) {
      filter.rent = {};
      if (min) filter.rent.$gte = parseInt(min);
      if (max) filter.rent.$lte = parseInt(max);
    }

    if (search) {
      const regex = new RegExp(search, "i");
      filter = {
        $and: [
          filter,
          {
            $or: [
              { pgname: regex },
              { city: regex },
              { category: regex },
              { pgtype: regex },
              { address: regex },
            ],
          },
        ],
      };
    }
    console.log("Applied Filters:", filter);

    const pgs = await PgCollection.find(filter);
    res.json(pgs);
  } catch (err) {
    console.error("Filter error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

//get PG by Id (update purpose or anything else)
router.get("/getPgData/:id", async (req, res) => {
  try {
    const pg = await PgCollection.findById(req.params.id);
    if (!pg) {
      return res.status(404).json({ message: "PG not found for this id" });
    }
    res.json(pg);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch PG data" });
  }
});

//update pg data by ID
router.put("/updatePgData/:id", upload.array("images", 5), async (req, res) => {
  try {
    const existingPg = await PgCollection.findById(req.params.id);
    if (!existingPg) {
      return res.status(404).json({ message: "PG not found" });
    }

    let updatedImages = existingPg.images;
    if (req.files && req.files.length > 0) {
      updatedImages = req.files.map((file) => file.path.replace(/\\/g, "/"));
    }

    const updatedData = {
      ...req.body,
      images: updatedImages,
    };

    const updatedPg = await PgCollection.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(updatedPg);
  } catch (error) {
    console.error("Update error:", error);
    res
      .status(500)
      .json({ error: "Failed to update PG", details: error.message });
  }
});

//delete pg by PG ID
router.delete("/deletePg/:id", async (req, res) => {
  try {
    const deletedPg = await PgCollection.findByIdAndDelete(req.params.id);
    if (!deletedPg) {
      return res.status(404).json({ message: "PG not found" });
    }
    res.json({ message: "PG deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete PG" });
  }
});

//getting distinc pg details by owners ID
router.post("/getPGsByOwner", async (req, res) => {
  const { userId } = req.body;
  if (!userId) {
    return res.status(400).json({ message: "User ID Is required" });
  }

  try {
    const pgList = await PgCollection.find({ ownerId: userId });
    res.json(pgList);
    console.log(pgList);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

//fetching booking history of pg
router.get("/get-booking-history/:id", async (req, res) => {
  try {
    const pgId = req.params.id;

    const bookingData = await Booking.find({ pgId: pgId }).sort({
      createdAt: -1,
    });

    if (!bookingData || bookingData.length === 0) {
      return res
        .status(404)
        .json({ message: "No bookings found for this PG." });
    }

    res.status(200).json(bookingData);
  } catch (error) {
    console.error("Error fetching booking data:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching booking details." });
  }
});

//getting payment history
router.get("/get-payment-history/:id", async (req, res) => {
  try {
    const pgId = req.params.id;

    const paymentData = await Payment.find({ pgId: pgId }).sort({
      createdAt: -1,
    });

    if (!paymentData || paymentData.length === 0) {
      return res
        .status(404)
        .json({ message: "No Payment details found for this pg" });
    }

    res.status(200).json(paymentData);
  } catch (error) {
    console.error("Error fetching payment data:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching payment details." });
  }
});

router.get("/get-booking-details/:id", async (req, res) => {
  try {
    const pgId = req.params.id;

    const bookingData = await Booking.find({ pgId: pgId })
      .sort({ createdAt: -1 })
      .limit(5);

    if (!bookingData || bookingData.length === 0) {
      return res
        .status(404)
        .json({ message: "No bookings found for this PG." });
    }

    res.status(200).json(bookingData);
  } catch (error) {
    console.error("Error fetching booking data:", error);
    res
      .status(500)
      .json({ message: "Server error while fetching booking details." });
  }
});

// get pg details from user ID
router.get("/getPgByUserId/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    const bookings = await Booking.find({ userId }).sort({ createdAt: -1 });

    if (!bookings || bookings.length === 0) {
      return res
        .status(404)
        .json({ message: "No bookings found for this user." });
    }

    const pgIds = bookings.map((b) => b.pgId);

    const pgDetails = await PgCollection.find({ _id: { $in: pgIds } });

    if (!pgDetails || pgDetails.length === 0) {
      return res
        .status(404)
        .json({ message: "No PGs found for these bookings." });
    }

    res.status(200).json(pgDetails);
  } catch (error) {
    console.error("Error fetching PGs by user ID:", error.message);
    res.status(500).json({ message: "Server error while fetching PGs." });
  }
});

router.get("/getBookingByUserID/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const bookings = await Booking.find({ userId: id });

    if (!bookings || bookings.length === 0) {
      return res.status(404).json({ message: "No bookings found" });
    }

    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching bookings by user ID:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.get("/getPaymentByUserId/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const payments = await Payment.find({ userId: id });

    if (!payments) {
      return res.status(404).json({ message: "No payment found " });
    }

    res.status(200).json(payments);
  } catch (error) {
    console.error("Error fetching bookings by user Id:", user);
    res.status(500).json({ message: "Internal server error" });
  }
});

// ====== ADMIN ROUTE TO APPROVE PG ======
router.put("/admin/approvePg/:id", async (req, res) => {
  try {
    const pg = await PgCollection.findByIdAndUpdate(
      req.params.id,
      { pgStatus: "verified" },
      { new: true }
    );
    if (!pg) return res.status(404).json({ message: "PG not found" });

    res.json({ message: "PG verified successfully", pg });
  } catch (error) {
    res.status(500).json({ message: "Server error while approving PG", error });
  }
});

module.exports = router;
