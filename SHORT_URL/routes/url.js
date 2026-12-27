const express = require("express");
const router = express.Router();
const {
  generateNewShortURL,
  handle_redirectURL,
  showAnalytics,
  showAnalyticsAll
} = require("../controllers/url");
const { restrictToLoggedInUserOnly } = require("../middlewares/auth");

router.post("/", restrictToLoggedInUserOnly, generateNewShortURL);
router.get("/api/analytics", restrictToLoggedInUserOnly, showAnalyticsAll);
router.get("/analytics/:shortID", restrictToLoggedInUserOnly, showAnalytics);
router.get("/:shortID", handle_redirectURL);
module.exports = router;
