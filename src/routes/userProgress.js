const express = require("express");

const { authenticateToken } = require("../middleware/auth");
const {
  getUserProgressController,
} = require("../controllers/getUserProgressController");

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Student routes

router.get("/:userId", getUserProgressController);

module.exports = router;
