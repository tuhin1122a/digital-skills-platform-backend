const express = require("express")
const ResultController = require("../controllers/resultController")
const { authenticateToken } = require("../middleware/auth")

const router = express.Router()

// All routes require authentication
router.use(authenticateToken)

// Student routes
router.post("/submit", ResultController.submitResult)
router.get("/my-results", ResultController.getUserResults)

module.exports = router
