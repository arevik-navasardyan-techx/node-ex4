const authService = require("../services/login.service");
const { verifyToken } = require("../jwt");
const config = require("../config");

class LoginController {
  async login(req, res, next) {
    try {
      const existingToken = req.cookies.authToken;
      if (existingToken) {
        try {
          const checkedToken = verifyToken(existingToken);
          return res.status(200).json({
            message: "Already logged in",
            user: checkedToken,
          });
        } catch (err) {
          res.clearCookie("authToken");
        }
      }

      const result = await authService.login(req.body);
      const user = result.user;
      const token = result.token;

      console.log(`In login controller, token: ${token}`);

      res.cookie("authToken", token, {
        httpOnly: true,
        secure: config.nodeEnv === "production",
        sameSite: "strict",
        maxAge: config.expDateMs,
      });

      res.status(200).json({
        message: "Login successful",
        user,
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new LoginController();
