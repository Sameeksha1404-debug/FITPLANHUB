const express = require("express");
const router = express.Router();
const { getData, saveData } = require("../utils/fileHelper");

// Signup route
router.post("/signup", (req, res) => {
  const { name, email, password, role } = req.body;
  const users = getData("users.json");

  if (users.find(u => u.email === email)) {
    return res.status(400).json({ error: "Email already exists" });
  }

  const newUser = { id: Date.now(), name, email, password, role };
  users.push(newUser);
  saveData("users.json", users);

  res.status(201).json({ message: "Signup successful", user: newUser });
});

// Login route
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const users = getData("users.json");

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(400).json({ error: "Invalid credentials" });

  res.json({ message: `Welcome ${user.name}`, user });
});

module.exports = router;
