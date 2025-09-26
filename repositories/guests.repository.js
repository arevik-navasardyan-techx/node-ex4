const { json } = require("express");
const db = require("../connection");

class GuestsRepository {
  async findAll() {
    console.log("In guest repository");
    const result = await db.query("SELECT * FROM guest");
    console.log(result.rows);
    return result.rows;
  }

  async findById(id) {
    console.log("In guest repository");
    const result = await db.query("SELECT * FROM guest WHERE guest_id = $1", [
      Number(id),
    ]);
    return result.rows[0];
  }

  async create(guest) {
    const { first_name, last_name, email, phone, room_n, cleaned_at } = guest;

    const query = `
          INSERT INTO guest 
            (first_name, last_name, email, phone, room_n, cleaned_at)
          VALUES ($1, $2, $3, $4, $5, $6)
          RETURNING *;
        `;

    const result = await db.query(query, [
      first_name,
      last_name,
      email,
      phone,
      room_n,
      cleaned_at,
    ]);

    return result.rows[0];
  }

  async update(id, changes) {
    const keys = Object.keys(changes);
    const values = Object.values(changes);
    const setClause = keys.map((key, idx) => `${key} = $${idx + 1}`).join(", ");
    const query = `
          UPDATE guest
          SET ${setClause}
          WHERE guest_id = $${keys.length + 1}
          RETURNING *;
        `;

    const result = await db.query(query, [...values, id]);
    return result.rows[0];
  }

  async remove(id) {
    const query = `DELETE FROM guest WHERE guest_id = $1 RETURNING *`;
    const result = await db.query(query, [id]);
    return result;
  }
}

module.exports = new GuestsRepository();
