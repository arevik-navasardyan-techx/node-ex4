const jwt = require("jsonwebtoken");
const config = require("./config");
const { Unauthorized } = require("./utils/http-errors");

function signAccessToken(payload) {
  return jwt.sign(payload, config.ACCESS_TOKEN_SECRET, {
    expiresIn: config.ACCESS_TOKEN_EXP_S,
  });
}

function signRefreshToken(payload) {
  return jwt.sign(payload, config.REFRESH_TOKEN_SECRET, {
    expiresIn: config.REFRESH_TOKEN_EXP_S,
  });
}

function verifyAccessToken(token) {
  try {
    return jwt.verify(token, config.ACCESS_TOKEN_SECRET);
  } catch (err) {
    throw new Unauthorized("Access Token is invalid or expired.");
  }
}

function verifyRefreshToken(token) {
  try {
    return jwt.verify(token, config.REFRESH_TOKEN_SECRET);
  } catch (err) {
    throw new Unauthorized("Refresh Token is invalid or expired.");
  }
}

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
