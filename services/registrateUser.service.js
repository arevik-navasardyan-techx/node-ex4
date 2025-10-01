const bcrypt = require("bcrypt");
const registrateUser = require("../repositories/registrate.repository");
const { BadRequest, NotFound, Conflict } = require("../utils/http-errors");
const { signToken } = require("../jwt");

class RegistrateService {
  async createUser(user) {
    console.log("In registrateUser service");

    if (!user.first_name || !user.last_name || !user.email || !user.password) {
      throw new BadRequest("Missing required user fields");
    }

    const saltRounds = 10;
    const hashedPassword = await this.hashPassword(user.password, saltRounds);

    const newUser = {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      password: hashedPassword,
    };

    const savedUser = registrateUser.createUser(newUser);

    const tokenPayload = {
      id: savedUser.user_id,
      email: savedUser.email,
      //   role: savedUser.role || "user",
    };

    const token = signToken(tokenPayload);

    return { user: savedUser, token };
  }

  async hashPassword(password, saltRounds) {
    return await bcrypt.hash(password, saltRounds);
  }
}

module.exports = new RegistrateService();
