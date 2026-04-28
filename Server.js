const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// API: Get all quotes
app.get("/api/quotes", (req, res) => {
  const data = JSON.parse(fs.readFileSync("database.json"));
  res.json(data.quotes);
});

// API: Submit new quote
app.post("/api/quotes", (req, res) => {
  const data = JSON.parse(fs.readFileSync("database.json"));
  data.quotes.push(req.body);

  fs.writeFileSync("database.json", JSON.stringify(data, null, 2));
  res.status(201).json({ message: "Quote submitted" });
});

// API: Quote count
app.get("/api/quote-count", (req, res) => {
  const data = JSON.parse(fs.readFileSync("database.json"));
  res.json({ count: data.quotes.length });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});