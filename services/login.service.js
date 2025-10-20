const bcrypt = require("bcrypt");
const loginRepo = require("../repositories/login.repository");
const { BadRequest, NotFound } = require("../utils/http-errors");
const { signAccessToken, signRefreshToken } = require("../jwt");

class LoginService {
  async login(credentials) {
    const { email, password } = credentials;

    if (!email || !password) {
      throw new BadRequest("Missing required email or password fields.");
    }

    const db_user = await loginRepo.findByEmail(email);

    if (!db_user) {
      throw new NotFound("The user is not found.");
    }

    const isPasswordValid = await bcrypt.compare(
      password, // not hashed
      db_user.password // hashed from db
    );

    if (!isPasswordValid) {
      throw new BadRequest("The password is wrong.");
    }

    const payload = { id: db_user.id, email: db_user.email };

    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    // NOTE: The RT is passed back so the controller can set it in the HTTP-only cookie.
    const userWithoutPassword = {
      id: db_user.id,
      email: db_user.email,
      firstName: db_user.first_name,
      lastName: db_user.last_name,
    };

    return {
      user: userWithoutPassword,
      accessToken,
      refreshToken,
    };
  }
}

module.exports = new LoginService();
