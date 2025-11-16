const express = require("express");
const router = express.Router()
const {
  registerController,
  loginController,
  logoutController,
  profileController,
} = require("../controller/auth.controller");

// Register
router.post("/register", registerController);

// Login
router.post("/login", loginController);

// Logout
router.post("/logout", logoutController);

//profile
router.get("/profile", profileController);



module.exports = router;
