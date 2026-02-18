const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const auth = require("../middleware/auth");

// ===== CREATE NEW USER =====
router.post("/users", auth(["admin"]), async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "User exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      email,
      password: hashedPassword,
      role: role || "user",
    });

    await newUser.save();
    res.status(201).json({ msg: "User created", user: { email, role: newUser.role } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===== GET ALL USERS =====
router.get("/users", auth(["admin"]), async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// ===== UPDATE USER =====
router.put("/users/:id", auth(["admin"]), async (req, res) => {
  const { email, password, role } = req.body;
  const updateData = { email, role };
  if (password) {
    updateData.password = await bcrypt.hash(password, 10);
  }
  await User.findByIdAndUpdate(req.params.id, updateData);
  res.sendStatus(200);
});

// ===== DELETE USER =====
router.delete("/users/:id", auth(["admin"]), async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.sendStatus(200);
});

module.exports = router;
