const express = require("express");
const crypto = require("crypto");

const app = express();
app.use(express.json());

const urlDatabase = {};

app.post("/api/shorten", (req, res) => {
  let { longUrl } = req.body;
  if (!longUrl) {
    return res.status(400).json({ error: "Please provide a longUrl" });
  }

  if (!/^https?:\/\//i.test(longUrl)) {
    longUrl = "https://" + longUrl;
  }

  const shortCode = crypto.randomBytes(3).toString("hex");
  urlDatabase[shortCode] = { longUrl, clicks: 0 };

  res.status(201).json({
    shortCode,
    shortUrl: `http://localhost:3000/${shortCode}`,
  });
});

app.get("/:shortCode", (req, res) => {
  const record = urlDatabase[req.params.shortCode];
  if (!record) {
    return res.status(404).send("Short URL not found");
  }

  record.clicks += 1;
  res.redirect(302, record.longUrl);
});

app.get("/api/stats/:shortCode", (req, res) => {
  const record = urlDatabase[req.params.shortCode];
  if (!record) {
    return res.status(404).json({ error: "Not found" });
  }
  res.json(record);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));