const express = require("express");
const QuestionController = require("../controllers/questionController");
const { authenticateToken, requireAdmin } = require("../middleware/auth");

const router = express.Router();

// Protected routes - all require authentication
router.use(authenticateToken);

// Student accessible routes
router.get("/", QuestionController.getQuestions);
router.get("/competencies", QuestionController.getCompetencies);
router.get("/:id", QuestionController.getQuestionsByUserId);

// Admin only routes
router.post("/", requireAdmin, QuestionController.addQuestion);

module.exports = router;
