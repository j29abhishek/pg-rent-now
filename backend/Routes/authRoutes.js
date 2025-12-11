const express = require("express");
const User = require("../models/Users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const verifyToken=require("../middlewares/verifyToken")
const checkRole=require("../middlewares/checkRole")
const router = express.Router();

//api for signup with OTP
const sendOtp = require("../utils/sendOtp");

router.post("/signup", async (req, res) => {
  const { username, contact, email, newPassword, confirmPassword, userType } =
    req.body;

  // 1. Validate input
  if (
    !username ||
    !contact ||
    !email ||
    !newPassword ||
    !confirmPassword ||
    !userType
  ) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  try {
    // 2. Check if user already exists
    let user = await User.findOne({ email });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    if (user) {
      if (user.isVerified) {
        return res.status(409).json({ message: "Email already registered" });
      }

      // 3. Update existing unverified user
      user.username = username;
      user.contact = contact;
      user.userType = userType;
      user.password = await bcrypt.hash(newPassword, 10);
      user.otp = otp;
      user.otpExpiresAt = otpExpiresAt;
      await user.save();
    } else {
      // 4. Create a new user
      user = new User({
        username,
        contact,
        email,
        userType,
        password: await bcrypt.hash(newPassword, 10),
        otp,
        otpExpiresAt,
        isVerified: false,
      });
      await user.save();
    }

    // 5. Send OTP to email
    await sendOtp(email, otp);
    return res.status(200).json({ message: "OTP sent to email" });
  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ message: "Server error during signup" });
  }
});

//otp verification route
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.isVerified)
      return res.status(400).json({ message: "User already verified" });

    if (user.otp !== otp || user.otpExpiresAt < Date.now()) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiresAt = undefined;
    await user.save();

    return res.status(200).json({ message: "Account verified successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "OTP verification failed" });
  }
});

router.post("/resend-otp", async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || user.isVerified) {
      return res.status(400).json({ message: "Invalid request" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    user.otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendOtp(email, otp);
    res.json({ message: "OTP resent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to resend OTP" });
  }
});

// Login route
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.isVerified) {
      return res.status(403).json({ message: "invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        userType: user.userType,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "7d" } // Optional: expire token in 7 days
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      userType: user.userType,
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Server error during login" });
  }
});

router.get("/user-info", async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token Missing" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const userInfo = await User.findById(decoded.userId).select("-password");
    res.json(userInfo);
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
});

router.get("/get-user-details/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id); // ✅ Use req.params.id, not req.query.id

    if (!user) {
      return res.status(404).json({ message: "User not found" }); // ✅ Proper status code
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({ message: "Error in fetching user details" });
  }
});

//update users details by id 

// route to update user details 
router.put("/updateUserDetailsById/:id", async (req, res) => {
  const { id } = req.params;
  const { username, email, contact } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { username, email, contact },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json({
      message: "User details updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
});


router.get("/check-role", verifyToken, (req, res) => {
  res.json({ role: req.user.userType });
});

module.exports = router;
