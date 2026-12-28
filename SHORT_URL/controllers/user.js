const crypto = require("crypto");
const User = require("../models/user");
const { setUser } = require("../service/auth");

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedPassword) {
  const [salt, key] = storedPassword.split(":");
  if (!salt || !key) return false;
  const hashBuffer = crypto.scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, "hex");
  if (hashBuffer.length !== keyBuffer.length) return false;
  return crypto.timingSafeEqual(hashBuffer, keyBuffer);
}

async function handleUserSignUp(req, res) {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).render("signup", {
      error: "All fields are required",
    });
  }
  try {
    await User.create({
      name,
      email,
      password: hashPassword(password),
    });
    return res.redirect("/");
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).render("signup", {
        error: "Email already exists",
      });
    }
    return res.status(500).render("signup", {
      error: "Something went wrong",
    });
  }
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).render("login", {
      error: "Email and password are required",
    });
  }
  const user = await User.findOne({ email });
  if (!user || !verifyPassword(password, user.password))
    return res.status(400).render("login", {
      error: "Invalid Username or Password",
    });
  const token = setUser(user);
  res.cookie("token", token);
  return res.redirect("/");
}
module.exports = {
  handleUserSignUp,
  handleUserLogin,
};
