const express = require("express");
const crypto = require("crypto");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const urlDatabase = {};

// Explicit root route fallback in case static lookup misses
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 1. Shorten a URL
app.post("/api/shorten", (req, res) => {
  let { longUrl } = req.body;
  if (!longUrl || typeof longUrl !== "string") {
    return res.status(400).json({ error: "Please provide a valid longUrl" });
  }

  longUrl = longUrl.trim();
  if (!/^https?:\/\//i.test(longUrl)) {
    longUrl = "https://" + longUrl;
  }

  let shortCode;
  do {
    shortCode = crypto.randomBytes(3).toString("hex");
  } while (urlDatabase[shortCode]);

  urlDatabase[shortCode] = {
    longUrl,
    clicks: 0,
    createdAt: new Date().toISOString(),
  };

  const baseUrl = `${req.protocol}://${req.get("host")}`;
  res.status(201).json({
    shortCode,
    shortUrl: `${baseUrl}/${shortCode}`,
  });
});

// 2. List all shortened URLs & analytics
app.get("/api/urls", (req, res) => {
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  const list = Object.entries(urlDatabase).map(([shortCode, data]) => ({
    shortCode,
    shortUrl: `${baseUrl}/${shortCode}`,
    ...data,
  }));
  res.json(list);
});

// 3. Check stats for one short code
app.get("/api/stats/:shortCode", (req, res) => {
  const record = urlDatabase[req.params.shortCode];
  if (!record) {
    return res.status(404).json({ error: "Not found" });
  }
  res.json(record);
});

// 4. Redirect & increment clicks
app.get("/:shortCode", (req, res) => {
  const record = urlDatabase[req.params.shortCode];
  if (!record) {
    return res.status(404).send("Short URL not found");
  }

  record.clicks += 1;
  res.redirect(302, record.longUrl);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

