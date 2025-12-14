const express = require("express");
const router = express.Router();
const { getData, saveData } = require("../utils/fileHelper");

// Get all trainers
router.get("/", (req, res) => {
  const trainers = getData("trainers.json");
  res.json(trainers);
});

// Add a new trainer (for admin purpose)
router.post("/add", (req, res) => {
  const { name, specialty } = req.body;
  const trainers = getData("trainers.json");

  const newTrainer = { id: Date.now(), name, specialty };
  trainers.push(newTrainer);
  saveData("trainers.json", trainers);

  res.status(201).json({ message: "Trainer added successfully" });
});

module.exports = router;
