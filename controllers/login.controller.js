const authService = require("../services/auth.service");
const { verifyToken } = require("../jwt");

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
        } catch (err) {}
      }

      const { user, token } = await authService.login(req.body);

      res.cookie("authToken", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 1000,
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
