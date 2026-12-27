const express = require("express");
const router = express.Router();
const {
  generateNewShortURL,
  handle_redirectURL,
  showAnalytics,
} = require("../controllers/url");

router.post("/", generateNewShortURL);
router.get("/:shortID", handle_redirectURL);
router.get("/analytics/:shortID", showAnalytics);
module.exports = router;
