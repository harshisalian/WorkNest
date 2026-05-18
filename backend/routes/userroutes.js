const express = require("express");
const { getUsers, getUserById, deleteUser } = require("../controllers/usercontroller");
const { Protect, adminOnly } = require("../middlewares/authmiddleware");

const router = express.Router();

// User Management Routes

router.get("/", Protect, getUsers);
// Get all users (Admin only)

router.get("/:id", Protect, getUserById);
// Get a specific user

router.delete("/:id", Protect, adminOnly, deleteUser);
// Delete user (Admin only)

module.exports = router;