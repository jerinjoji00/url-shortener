# URL Shortener

A lightweight full-stack URL shortener built with **Node.js**, **Express.js**, and a plain **HTML/CSS/JS** frontend served directly by the backend. It supports link shortening, `302` redirect tracking, one-click clipboard copy, and click analytics.

## Features

- **Browser UI (`public/index.html`)**: Paste a URL, generate a short link, copy it with one click, and view inline error feedback without page reloads.
- **URL Shortening (`POST /api/shorten`)**: Normalizes missing `http://`/`https://` schemes, generates collision-checked 6-character hex short codes via `crypto.randomBytes`, and returns the full `shortUrl`.
- **Click-Tracked Redirects (`GET /:shortCode`)**: Increments the click counter and issues a `302` temporary redirect so repeat visits still pass through the server.
- **Analytics Endpoints**: Inspect individual link stats (`GET /api/stats/:shortCode`) or list all stored links (`GET /api/urls`).

## Project Structure

``text
url-shortener/
├── public/
│   └── index.html
├── server.js
├── package.json
└── .gitignore

#Live deploy
https://url-shortener-3ich.onrender.com
