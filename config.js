require("dotenv").config();

module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET_KEY,
  tokenHeaderKey: process.env.TOKEN_HEADER_KEY,
  expDateMs: parseInt(process.env.EXP_DATE_MS, 10),
  nodeEnv: process.env.NODE_ENV || "development",
};
