const User = require("../models/User");

exports.login = async (req, res) => {
  const { email, password, loginType } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ msg: "Invalid credentials" });

  if (loginType && user.role !== loginType) {
    return res.status(403).json({ msg: "Unauthorized login" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ msg: "Invalid credentials" });

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });

  res.json({
    accessToken,
    user: {
      id: user._id,
      name: user.name,
      role: user.role
    }
  });
};
