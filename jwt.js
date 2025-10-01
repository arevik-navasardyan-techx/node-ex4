const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET_KEY;
const expDate = process.env.EXP_DATE;

exports.signToken = (claims) =>
  jwt.sign(claims, SECRET, { expiresIn: expDate });

exports.verifyToken = (token) => jwt.verify(token, SECRET);
