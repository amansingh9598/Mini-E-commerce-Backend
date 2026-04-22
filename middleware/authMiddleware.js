const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.json({ msg: "No token provided" });
    }
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.json({ msg: "Invalid token format" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();

  } catch (err) {
    return res.json({ msg: "Invalid token" });
  }
};