import express from "express";
import fetch from "node-fetch";

const app = express();

// Serve frontend
app.use(express.static("."));

// API route
app.get("/api/all-one-downloader", async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).json({ error: "URL parameter required" });

  try {
    const response = await fetch("https://auto-download-all-in-one.p.rapidapi.com/v1/social/autolink", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-rapidapi-host": "auto-download-all-in-one.p.rapidapi.com",
        "x-rapidapi-key": process.env.RAPIDAPI_KEY, // pakai env
      },
      body: JSON.stringify({ url }),
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch from RapidAPI" });
  }
});

export default app;