const express = require("express");
const route = require("./routes/url");
const connectToMongoDB = require("./connections");
const path = require("path");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const cookieParser = require("cookie-parser");

const { checkForAuthentication,restrictTo } = require("./middlewares/auth");

const app = express();
const PORT = 8000;

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

connectToMongoDB(process.env.MONGO_URL || "mongodb://127.0.0.1:27017/short_url")
  .then(() => console.log("Connected to Database"))
  .catch((err) => console.error("Database connection error:", err));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthentication)

app.use("/url", restrictTo(["NORMAL"]), route);
app.use("/user", userRoute);
app.use("/", staticRoute);

app.listen(PORT, () => console.log("Server started at Port -> " + PORT));
