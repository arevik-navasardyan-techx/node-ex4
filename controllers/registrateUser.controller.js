const authService = require("../services/registrateUser.service");

class SignUpController {
  async createUser(req, res, next) {
    try {
      const response = await authService.createUser(req.body);
      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new SignUpController();
