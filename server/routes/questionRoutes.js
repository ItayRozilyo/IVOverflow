const express = require("express");
const router = express.Router();
const {
  createQuestion,
  getQuestions,
  getQuestionAnswer,
} = require("../controllers/questionController");
const { protect } = require("../middleware/authMiddleware");

router.post("/createQuestion", protect, createQuestion);
router.get("/getQuestions", protect, getQuestions);
router.get("/getQuestionAnswer/:id", protect, getQuestionAnswer);

module.exports = router;