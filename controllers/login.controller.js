const loginService = require("../services/login.service");
const { verifyRefreshToken, signAccessToken } = require("../jwt");
const { Unauthorized } = require("../utils/http-errors");
const config = require("../config");

class LoginController {
  async login(req, res, next) {
    try {
      const { user, accessToken, refreshToken } = await loginService.login(
        req.body
      );

      res.cookie("authToken", refreshToken, {
        httpOnly: true,
        secure: config.nodeEnv === "production",
        sameSite: "strict",
        maxAge: config.refreshTokenExpMs,
      });

      res.status(200).json({
        message: "Login successful",
        user,
        accessToken,
      });
    } catch (err) {
      next(err);
    }
  }

  async refreshToken(req, res, next) {
    try {
      const refreshToken = req.cookies.authToken;

      if (!refreshToken) {
        throw new Unauthorized("No refresh token found.");
      }

      const decoded = verifyRefreshToken(refreshToken);

      const newAccessToken = signAccessToken({
        id: decoded.id,
        email: decoded.email,
      });

      res.status(200).json({
        message: "Token refreshed successfully",
        accessToken: newAccessToken,
      });
    } catch (err) {
      res.clearCookie("authToken");
      next(err);
    }
  }

  async logout(req, res, next) {
    try {
      res.clearCookie("authToken");
      res.status(200).json({ message: "Logout successful" });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new LoginController();
