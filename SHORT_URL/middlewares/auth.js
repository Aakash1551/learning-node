const { getUser } = require("../service/auth");

async function restrictToLoggedInUserOnly(req, res, next) {
  const userUid = req.headers['authorization'];
  if (!userUid) return res.redirect("/login");
  if (!userUid.startsWith('Bearer ')) return res.redirect("/login");
  const token = userUid.slice(7).trim();
  const user = getUser(token);
  if (!user) return res.redirect("/login");

  req.user = user;
  next();
}

async function checkAuth(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
  req.user = getUser(token);
  next();
}

module.exports = {
  restrictToLoggedInUserOnly,
  checkAuth
};
