const express = require("express");
const router = express.Router();
const {
  generateNewShortURL,
  handle_redirectURL,
  showAnalytics,
  showAnalyticsAll
} = require("../controllers/url");

router.post("/", generateNewShortURL);
router.get("/:shortID", handle_redirectURL);
router.get("/analytics/:shortID", showAnalytics);
router.get("/api/analytics", showAnalyticsAll);
module.exports = router;
