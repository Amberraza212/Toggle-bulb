import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let bulbOn = false; // default OFF

// Get bulb status
app.get("/api/bulb", (req, res) => {
  res.json({ status: bulbOn ? "on" : "off" });
});

// Toggle bulb
app.post("/api/bulb/toggle", (req, res) => {
  bulbOn = !bulbOn;
  res.json({ status: bulbOn ? "on" : "off" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
