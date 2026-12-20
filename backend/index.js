import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/dishes", (req, res) => {
  const rows = db.prepare("SELECT * FROM dishes ORDER BY id").all();
  res.json(rows);
});

app.get("/api/places", (req, res) => {
  const rows = db.prepare("SELECT * FROM places").all();
  res.json(rows);
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});