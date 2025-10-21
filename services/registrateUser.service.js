const bcrypt = require("bcrypt");
const registrateRepo = require("../repositories/registrate.repository");
const loginRepo = require("../repositories/login.repository");
const { BadRequest, Conflict } = require("../utils/http-errors");
const { signAccessToken, signRefreshToken } = require("../jwt");

class RegistrateUserService {
  async signup(userData) {
    console.log("IN registrate service");
    const { first_name, last_name, email, password } = userData;

    if (!first_name || !last_name || !email || !password) {
      throw new BadRequest("Missing required user fields.");
    }

    const existingUser = await loginRepo.findByEmail(email);
    if (existingUser) {
      throw new Conflict("A user with this email already exists.");
    }
    console.log("sdfghjklkjhgfdfghjk");

    const hashedPassword = await this.hashPassword(password);
    console.log("5555555555555555");
    const db_user = await registrateRepo.create({
      first_name,
      last_name,
      email,
      hashedPassword,
    });
    console.log(hashedPassword);

    const payload = { id: db_user.id, email: db_user.email };

    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    return {
      user: db_user,
      accessToken,
      refreshToken,
    };
  }
  async hashPassword(password) {
    const saltRounds = 10;
    const newpassword = await bcrypt.hash(password, saltRounds);
    return newpassword;
  }
}

module.exports = new RegistrateUserService();
