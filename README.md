# URL Shortener

A simple URL shortener built with Node.js and Express. It provides an API to create short links, redirect to the original URL, and view click statistics.

## Requirements

- [Node.js](https://nodejs.org/)

## Run locally

From the project folder, run:

`bash
npm install
node server.js

## Send a POST request to /api/shorten with a longUrl:
  curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d "{\"longUrl\":\"https://example.com\"}"

## Open the returned short URL in a browser to redirect to the original URL.
