const shortid = require("shortid");
const URL = require("../models/url");

async function generateNewShortURL(req, res) {
  const body = req.body;
  if (!body || !body.url)
    return res.status(400).json({ msg: "url is required" });

  let parsedUrl;
  try {
    parsedUrl = new globalThis.URL(body.url);
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
      return res.status(400).json({ msg: "Only http and https URLs are allowed" });
    }
  } catch {
    return res.status(400).json({ msg: "Invalid URL" });
  }

  const shortID = shortid();
  await URL.create({
    shortID: shortID,
    redirectURL: parsedUrl.href,
    visitHistory: [],
    createdBy: req.user._id,
  });
  const allUrls = await URL.find({ createdBy: req.user._id });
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
    createdBy: req.user._id,
  });
  if (!entry) return res.status(404).json({ msg: "Short URL not found" });
  res.json({ Total_Clicks: entry.visitHistory.length });
}
async function showAnalyticsAll(req, res) {
  const allUrls = await URL.find({ createdBy: req.user._id });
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
