const express = require("express");
const router = express.Router();

const {
  Signup,
  Login,
} = require("../Controllers/AuthControllers.js");

const {
  userVerification,
} = require("../Middlewares/AuthMiddlewares.js");

// Debug imports
console.log("Signup:", typeof Signup);
console.log("Login:", typeof Login);
console.log("Verification:", typeof userVerification);

// Signup
router.post("/signup", Signup);

// Login
router.post("/login", Login);

// Test routes
router.get("/signup", (req, res) => {
  res.send("Signup route exists");
});

router.get("/login", (req, res) => {
  res.send("Login route exists");
});

// Verify user
if (typeof userVerification === "function") {
  router.post("/", userVerification);
} else {
  console.error(
    "ERROR: userVerification is not exported correctly"
  );
}

module.exports = router;