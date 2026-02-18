const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/jwt");

const router = express.Router();

router.post("/login", async (req, res) => {
    console.log("login=============", req);
  const { email, password, loginType } = req.body;
  console.log("email=============", email);

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ msg: "User not found" });

  if (user.role !== loginType)
    return res.status(403).json({ msg: "Invalid role" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ msg: "Wrong password" });

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
  });

  res.json({
    user: { id: user._id, email: user.email, role: user.role },
    accessToken,
  });
});

router.post("/refresh", async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.sendStatus(401);

  const user = await User.findOne({ refreshToken: token });
  if (!user) return res.sendStatus(403);

  jwt.verify(token, process.env.JWT_REFRESH_SECRET, (err) => {
    if (err) return res.sendStatus(403);

    const newAccessToken = generateAccessToken(user);
    res.json({ accessToken: newAccessToken });
  });
});

router.post("/logout", async (req, res) => {
  const token = req.cookies.refreshToken;
  if (token) {
    await User.findOneAndUpdate(
      { refreshToken: token },
      { refreshToken: "" }
    );
  }
  res.clearCookie("refreshToken");
  res.sendStatus(200);
});

module.exports = router;
