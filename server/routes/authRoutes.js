const express = require("express");
const router = express.Router();
const { login, getUserInfo } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/login", login);
router.get("/userInfo", protect, getUserInfo);

module.exports = router;