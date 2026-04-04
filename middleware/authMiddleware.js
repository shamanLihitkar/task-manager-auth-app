const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
//   const token = req.headers.authorization;
console.log("middleware called");
const token = req.cookies.token;
console.log("Token from cookie:", token);

  // No token
  if (!token) {
    return res.send("Access denied. No token provided.");
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user data
    req.user = decoded;
    console.log("Decoded token data:", decoded);
    console.log("name from token:", req.user.name);
    next(); // move to next
  } catch (err) {
    res.send("Invalid token");
  }
};

module.exports = authMiddleware;