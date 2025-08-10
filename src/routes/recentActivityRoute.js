const express = require("express");

const { authenticateToken } = require("../middleware/auth");

const {
  getRecentActivityController,
} = require("../controllers/recentActivityControlle");

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Student routes

router.get("/:userId", getRecentActivityController);

module.exports = router;
