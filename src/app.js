const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to Dashboard");
});

app.get("/test", (req, res) => {
  res.send("Welcome to Testing");
});

app.listen(1221, () => {
  console.log("Server is running");
});
