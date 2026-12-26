const User = require("../Models/UserModel");
const bcrypt = require("bcryptjs");
const { createSecretToken } = require("../util/SecretToken");

// Cookie configuration
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 24 * 60 * 60 * 1000,
};

// ===============================
// SIGNUP CONTROLLER
// ===============================

const Signup = async (req, res) => {
  try {
    const { email, password, username } = req.body || {};

    // Validate fields
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      typeof username !== "string" ||
      !email.trim() ||
      !password ||
      !username.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check existing user
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered. Please login.",
      });
    }

    // Validate password
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    // IMPORTANT:
    // Password hashing is handled by UserModel.js
    // Do not hash password here again.

    const user = await User.create({
      email: normalizedEmail,
      username: username.trim(),
      password,
    });

    console.log("SIGNUP SUCCESSFUL");
    console.log("Registered Email:", user.email);

    return res.status(201).json({
      success: true,
      message: "Signup successful. Please login.",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      },
    });

  } catch (error) {
    console.error("Signup Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Signup failed",
    });
  }
};

// ===============================
// LOGIN CONTROLLER
// ===============================

const Login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    // Validate fields
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    console.log("LOGIN ATTEMPT");
    console.log("Searching Email:", normalizedEmail);

    // Database diagnostics
    console.log("Database:", User.db.name);
    console.log("Collection:", User.collection.name);

    // Find user
    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    console.log("User Found:", Boolean(user));

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Compare entered password with stored hash
    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    console.log("Password Match:", isPasswordCorrect);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Generate authentication token
    const token = createSecretToken(user._id);

    // Set authentication cookie
    res.cookie("token", token, cookieOptions);

    console.log("LOGIN SUCCESSFUL");

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      },
    });

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

// ===============================
// EXPORT CONTROLLERS
// ===============================

module.exports = {
  Signup,
  Login,
};