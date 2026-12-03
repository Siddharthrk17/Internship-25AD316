const express = require("express");
const {
  registerUser,
  loginUser,
  getCurrentUser,
  getUserData,
  getAdminData,
  logoutUser
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

// Protected routes (requires valid JWT cookie)
router.get("/me", authMiddleware, getCurrentUser);
router.get("/dashboard", authMiddleware, roleMiddleware("user", "admin"), getUserData);

// Role-based route (requires admin role)
router.get("/admin", authMiddleware, roleMiddleware("admin"), getAdminData);

module.exports = router;
