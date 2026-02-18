const jwt = require("jsonwebtoken");

module.exports = (roles = []) => {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.sendStatus(401);
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, process.env.JWT_ACCESS_SECRET, (err, decoded) => {
      if (err) {
        console.error("JWT error:", err.message);
        return res.sendStatus(403);
      }

      // 🔥 ROLE CHECK
      if (roles.length && !roles.includes(decoded.role)) {
        console.log("Role mismatch:", decoded.role);
        return res.sendStatus(403);
      }

      req.user = decoded;
      next();
    });
  };
};
