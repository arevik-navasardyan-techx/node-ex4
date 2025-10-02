const bcrypt = require("bcrypt");
const registrateUser = require("../repositories/login.repository");
const { BadRequest, NotFound, Conflict } = require("../utils/http-errors");
const { signToken } = require("../jwt");

class RegistrateService {
  async login(user) {
    console.log("In login user service");

    if (!user.email || !user.password) {
      throw new BadRequest("Missing required user fields");
    }

    const saltRounds = 10;
    const hashedPassword = await this.hashPassword(user.password, saltRounds);

    const db_user = await registrateUser.findByEmail(user.email);

    if (db_user) {
      if (db_user.password === hashedPassword) {
        return db_user;
      }
      throw new BadRequest(`The password is wrong`);
    }

    throw new NotFound(`The user in not found`);
  }

  async hashPassword(password, saltRounds) {
    return await bcrypt.hash(password, saltRounds);
  }
}

module.exports = new RegistrateService();
