require("./instrument.js");
const Sentry = require("@sentry/node");
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  Sentry.metrics.gauge("delayInSeconds", 130);
  res.json({ message: "Hello, Metrics!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
