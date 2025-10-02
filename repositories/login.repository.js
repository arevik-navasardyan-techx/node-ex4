const { json } = require("express");
const db = require("../connection");

class LoginUserRepository {
  async findByEmail(email) {
    const query = `SELECT * FROM USERS 
        WHERE email = $1
      RETURNING *;`;

    const result = await db.query(query, [email]);

    return result.rows[0];
  }
}

module.exports = new LoginUserRepository();
