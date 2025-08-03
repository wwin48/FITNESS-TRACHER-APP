const jwt = require("jsonwebtoken");

exports.authCheck = async (req, res, next) => {
  try {
    const headerToken = req.headers.authorization
    if(!headerToken) return res.status(401).json({ message: 'No token provided' })
    
    const token = headerToken.split(" ")[1]
    const decode = jwt.verify(token, process.env.SECRET)
    req.user = decode

    next()
  } catch (err) {
    console.error("Auth Error:", err);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
