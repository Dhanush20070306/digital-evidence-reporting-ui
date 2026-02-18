const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});app.post("/report", (req, res) => {
  console.log("Received data:", req.body);
  res.json({ message: "Evidence report received successfully" });
});