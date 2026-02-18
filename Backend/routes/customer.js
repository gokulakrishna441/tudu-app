const express = require("express");
const Customer = require("../models/Customer");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/", auth(["user"]), async (req, res) => {
  const customer = await Customer.create({
    userId: req.user.id,
    name: req.body.name,
    age: req.body.age,
  });

  res.status(201).json(customer);
});

router.get("/", auth(["user"]), async (req, res) => {
  const customers = await Customer.find({ userId: req.user.id });
  res.json(customers);
});

router.delete("/:id", auth(["user"]), async (req, res) => {
  await Customer.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id,
  });

  res.sendStatus(200);
});

// ✅ UPDATE customer
router.put("/:id", auth(["user"]), async (req, res) => {
  const { name, age } = req.body;

  const customer = await Customer.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id }, // 🔒 ownership check
    { name, age },
    { new: true }
  );

  if (!customer) {
    return res.status(404).json({ msg: "Customer not found" });
  }

  res.json(customer);
});

module.exports = router;
