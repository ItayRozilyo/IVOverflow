const express = require("express");
const router = express.Router();
const { vote, getVotes } = require("../controllers/voteController");
const { protect } = require("../middleware/authMiddleware");

router.post("/vote", protect, vote);
router.get("/getVotes/:answerId", protect, getVotes);

module.exports = router;