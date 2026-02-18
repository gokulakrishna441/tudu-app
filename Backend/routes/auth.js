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
  const { email, password, loginType } = req.body;

  if (!email || !password || !loginType) {
    return res.status(400).json({ msg: "Missing credentials" });
  }

  let user = await User.findOne({ email });

  // ✅ IF USER EXISTS → VALIDATE
  if (user) {
    if (user.role !== loginType) {
      return res.status(403).json({ msg: "Invalid role" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ msg: "Invalid credentials" });
    }
  }

  // ✅ IF USER DOES NOT EXIST → CREATE
  if (!user) {
    const hashedPassword = await bcrypt.hash(password, 10);

    user = await User.create({
      email,
      password: hashedPassword,
      role: loginType, // "admin" or "user"
      lastLoginAt: new Date(),
      lastLoginIP:
        req.headers["x-forwarded-for"] || req.socket.remoteAddress,
    });
  }

  // ✅ TOKEN GENERATION
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // ✅ UPDATE LOGIN INFO
  user.refreshToken = refreshToken;
  user.lastLoginAt = new Date();
  user.lastLoginIP =
    req.headers["x-forwarded-for"] || req.socket.remoteAddress;

  await user.save();

  // ✅ COOKIE
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  // ✅ RESPONSE
  res.json({
    user: {
      id: user._id,
      email: user.email,
      role: user.role,
      lastLoginAt: user.lastLoginAt,
    },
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
