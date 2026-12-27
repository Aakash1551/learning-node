const express = require("express");
const route = require("./routes/url");
const connectToMongoDB = require("./connections");

const app = express();
const PORT = 8000;

connectToMongoDB("mongodb://127.0.0.1:27017/short_url").then(() =>
  console.log("Connected to Database"),
);

app.use(express.json()); // middleware

app.use("/url", route);

app.listen(PORT, () => console.log("Server started at Port -> " + PORT));
