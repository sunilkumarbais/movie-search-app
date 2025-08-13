const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;
const API_KEY = process.env.OMDB_API_KEY;

if (!API_KEY) {
  console.warn("[WARN] OMDB_API_KEY not found in .env");
}

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true });
});

// Search movies by text query
// GET /api/search?q=batman&page=1
app.get("/api/search", async (req, res) => {
  try {
    const q = (req.query.q || "").trim();
    const page = req.query.page || 1;
    if (!q) return res.status(400).json({ Response: "False", Error: "Query 'q' is required" });

    const { data } = await axios.get("https://www.omdbapi.com/", {
      params: { apikey: API_KEY, s: q, page }
    });
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ Response: "False", Error: "Server error fetching movies" });
  }
});

// Movie details by IMDb ID
// GET /api/details?id=tt0372784
app.get("/api/details", async (req, res) => {
  try {
    const id = (req.query.id || "").trim();
    if (!id) return res.status(400).json({ Response: "False", Error: "Param 'id' is required" });

    const { data } = await axios.get("https://www.omdbapi.com/", {
      params: { apikey: API_KEY, i: id, plot: "full" }
    });
    res.json(data);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ Response: "False", Error: "Server error fetching details" });
  }
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});