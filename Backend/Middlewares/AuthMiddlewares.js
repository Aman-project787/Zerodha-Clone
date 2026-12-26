const User = require("../Models/UserModel");
require("dotenv").config();

const jwt = require("jsonwebtoken");

// ====================================
// USER VERIFICATION
// ====================================

const userVerification = async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        status: false,
        message: "No token found. Please login.",
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(
      token,
      process.env.TOKEN_KEY
    );

    // Find user in MongoDB
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        status: false,
        message: "User not found",
      });
    }

    // Verification successful
    return res.status(200).json({
      status: true,
      success: true,
      user: user.username,
      email: user.email,
    });

  } catch (error) {
    console.error("User Verification Error:", error.message);

    return res.status(401).json({
      status: false,
      message: "Invalid or expired token",
    });
  }
};


// ====================================
// VERIFY TOKEN MIDDLEWARE
// ====================================

const verifyToken = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login first",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.TOKEN_KEY
    );

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired session",
    });
  }
};


// ====================================
// EXPORT BOTH FUNCTIONS
// ====================================

module.exports = {
  userVerification,
  verifyToken,
};