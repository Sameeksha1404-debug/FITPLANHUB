const express = require("express");
const router = express.Router();
const { getData, saveData } = require("../utils/fileHelper");

// Get all plans
router.get("/", (req, res) => {
  const plans = getData("plans.json");
  res.json(plans);
});

// Add a new plan
router.post("/add", (req, res) => {
  const { title, description, price, trainerId } = req.body;
  const plans = getData("plans.json");

  const newPlan = { id: Date.now(), title, description, price, trainerId };
  plans.push(newPlan);
  saveData("plans.json", plans);

  res.status(201).json({ message: "Plan added successfully" });
});

// Get plans by trainer
router.get("/trainer/:trainerId", (req, res) => {
  const { trainerId } = req.params;
  const plans = getData("plans.json");
  const filteredPlans = plans.filter(plan => plan.trainerId == trainerId);
  res.json(filteredPlans);
});

module.exports = router;
