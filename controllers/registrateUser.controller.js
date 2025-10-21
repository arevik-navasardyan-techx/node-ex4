const registrateUserService = require("../services/registrateUser.service");
const config = require("../config");

class RegistrateUserController {
  async signup(req, res, next) {
    console.log("IN registrate controller");
    try {
      const { user, accessToken, refreshToken } =
        await registrateUserService.signup(req.body);

      res.cookie("authToken", refreshToken, {
        httpOnly: true,
        secure: config.nodeEnv === "production",
        sameSite: "strict",
        maxAge: config.refreshTokenExpMs,
      });

      res.status(201).json({
        message: "Registration successful",
        user,
        accessToken,
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new RegistrateUserController();
