const jwt = require("jsonwebtoken");
const config = require("./config");

exports.signToken = (payload) =>
  jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.expDateMs / 1000 + "s",
  });

exports.verifyToken = (token) => jwt.verify(token, config.jwtSecret);
