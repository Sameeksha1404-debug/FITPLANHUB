const express = require("express");
const router = express.Router();
const { getData, saveData } = require("../utils/fileHelper");

// Subscribe to a plan
router.post("/subscribe", (req, res) => {
  const { userId, planId } = req.body;
  const users = getData("users.json");

  const user = users.find(u => u.id == userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  if (!user.subscriptions) user.subscriptions = [];
  user.subscriptions.push(planId);
  saveData("users.json", users);

  res.json({ message: "Subscribed successfully" });
});

// Get user subscriptions
router.get("/:userId/subscriptions", (req, res) => {
  const { userId } = req.params;
  const users = getData("users.json");
  const plans = getData("plans.json");

  const user = users.find(u => u.id == userId);
  if (!user) return res.status(404).json({ error: "User not found" });

  const userPlans = (user.subscriptions || []).map(planId =>
    plans.find(plan => plan.id == planId)
  );

  res.json(userPlans);
});

module.exports = router;
