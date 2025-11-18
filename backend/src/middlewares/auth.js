const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

module.exports = function (req, res, next) {
  const header = req.headers.authorization;
  if (!header)
    return res.status(401).json({ message: "Authorization header required" });
  const token = header.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token missing" });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    console.log("TOKEN DECODED →", payload);
    req.user = payload; // { id, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
