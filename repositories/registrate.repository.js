const { json } = require("express");
const db = require("../connection");

class RegistrateUserRepository {
  async create(user) {
    const { first_name, last_name, email, hashedPassword } = user;

    const query = `INSERT INTO users 
        (first_name, last_name, email, password)
      VALUES ($1, $2, $3, $4)
      RETURNING *;`;

    const result = await db.query(query, [
      first_name,
      last_name,
      email,
      hashedPassword,
    ]);

    return result.rows[0];
  }
}

module.exports = new RegistrateUserRepository();
