const shortid = require("shortid");
const URL = require("../models/url");

async function generateNewShortURL(req, res) {
  const body = req.body;
  if (!body || !body.url)
    return res.status(400).json({ msg: "url is required" });
  const shortID = shortid();
  await URL.create({
    shortID: shortID,
    redirectURL: body.url,
    visitHistory: [],
    createdBy: req.user._id,
  });
  const allUrls = await URL.find({});
  return res.render("static", {
    id: shortID,
    urls: allUrls,
  });
}

async function handle_redirectURL(req, res) {
  const shortID = req.params.shortID;
  const entry = await URL.findOneAndUpdate(
    {
      shortID,
    },
    {
      $push: {
        visitHistory: { timestamp: Date.now() },
      },
    },
  );
  if (!entry) return res.status(404).json({ msg: "Short URL not found" });
  res.redirect(entry.redirectURL);
}

async function showAnalytics(req, res) {
  const shortID = req.params.shortID;
  const entry = await URL.findOne({
    shortID,
  });
  res.json({ Total_Clicks: entry.visitHistory.length });
}
async function showAnalyticsAll(req, res) {
  const allUrls = await URL.find({});
  res.render("home", {
    urls: allUrls,
  });
}

module.exports = {
  generateNewShortURL,
  handle_redirectURL,
  showAnalytics,
  showAnalyticsAll,
};
