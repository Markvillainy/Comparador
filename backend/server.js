import express from "express";
import cors from "cors";
import { scrapeAll } from "./scrapers.js";

const app = express();
app.use(cors());

app.get("/api/search", async (req, res) => {
  const product = req.query.product;

  if (!product) {
    return res.status(400).json({ error: "Falta el parámetro ?product=" });
  }

  try {
    const data = await scrapeAll(product);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Error ejecutando scrapeAll()", details: err.message });
  }
});

app.listen(3001, () => {
  console.log("🚀 Backend escuchando en http://localhost:3001");
});

