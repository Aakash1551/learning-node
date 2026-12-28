const express = require("express");
const router = express.Router();
const {
  generateNewShortURL,
  handle_redirectURL,
  showAnalytics,
  showAnalyticsAll
} = require("../controllers/url");
const { restrictTo } = require("../middlewares/auth");

router.post("/", restrictTo(["NORMAL", "ADMIN"]), generateNewShortURL);
router.get("/api/analytics", restrictTo(["ADMIN"]), showAnalyticsAll);
router.get("/analytics/:shortID", restrictTo(["NORMAL", "ADMIN"]), showAnalytics);
router.get("/:shortID", handle_redirectURL);

module.exports = router;