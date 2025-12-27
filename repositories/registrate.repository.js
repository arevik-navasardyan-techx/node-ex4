const { json } = require("express");
const db = require("../connection");

class RegistrateUserRepository {
  async createUser(user) {
    const { first_name, last_name, email, password } = user;

    const query = `INSERT INTO users 
        (first_name, last_name, email, password)
      VALUES ($1, $2, $3, $4)
      RETURNING *;`;

    const result = await db.query(query, [
      first_name,
      last_name,
      email,
      password,
    ]);

    return result.rows[0];
  }
}

module.exports = new RegistrateUserRepository();
