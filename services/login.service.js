const bcrypt = require("bcrypt");
const loginRepo = require("../repositories/login.repository");
const { BadRequest, NotFound, Conflict } = require("../utils/http-errors");
const { signToken } = require("../jwt");

class RegistrateService {
  async login(user) {
    console.log("In login user service");

    if (!user.email || !user.password) {
      throw new BadRequest("Missing required user fields");
    }

    const db_user = await loginRepo.findByEmail(user.email);

    if (!db_user) {
      throw new NotFound("The user is not found");
    }

    const isPasswordValid = await bcrypt.compare(
      user.password,
      db_user.password
    );
    if (!isPasswordValid) {
      throw new BadRequest("The password is wrong");
    }

    const token = signToken({ id: db_user.id, email: db_user.email });

    return { user: db_user, token };
  }

  async hashPassword(password, saltRounds) {
    return await bcrypt.hash(password, saltRounds);
  }
}

module.exports = new RegistrateService();
