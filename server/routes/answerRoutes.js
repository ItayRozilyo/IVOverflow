const express = require("express");
const router = express.Router();
const { createAnswer } = require("../controllers/answerController");
const { protect } = require("../middleware/authMiddleware");

router.post("/answer", protect, createAnswer);

module.exports = router;