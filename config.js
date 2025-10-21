require("dotenv").config();

const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET || "your-access-secret";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "your-refresh-secret";

const ACCESS_TOKEN_EXP_S = "15m";
const REFRESH_TOKEN_EXP_S = "7d";

const MS_IN_DAY = 24 * 60 * 60 * 1000;
const REFRESH_TOKEN_EXP_MS = 7 * MS_IN_DAY;

module.exports = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: process.env.PORT || 5000,

  ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET,
  ACCESS_TOKEN_EXP_S,
  REFRESH_TOKEN_EXP_S,

  refreshTokenExpMs: REFRESH_TOKEN_EXP_MS,
};
