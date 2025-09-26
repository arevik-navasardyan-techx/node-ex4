const { json } = require("express");
const db = require("../connection");

class BookingsRepository {
  async findAll() {
    console.log("In booking repository");
    const result = await db.query("SELECT * FROM booking");
    console.log(result.rows);
    return result.rows;
  }

  async findById(id) {
    console.log("In booking repository");
    const result = await db.query(
      "SELECT * FROM booking WHERE booking_id = $1",
      [Number(id)]
    );
    return result.rows[0];
  }

  async create(booking) {
    const parsed = JSON.parse(booking);
    const {
      guest_id,
      room_id,
      check_in_date,
      check_out_date,
      num_guests,
      status,
    } = parsed;

    const query = `
      INSERT INTO booking 
        (guest_id, room_id, check_in_date, check_out_date, num_guests, status)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *;
    `;

    const result = await db.query(query, [
      guest_id,
      room_id,
      check_in_date,
      check_out_date,
      num_guests,
      status,
    ]);

    return result.rows[0];
  }

  async update(id, changes) {
    const parsed = json.parse(changes);
    const keys = Object.keys(parsed);
    const values = Object.values(parsed);
    const setClause = keys.map((key, idx) => `${key} = $${idx + 1}`).join(", ");
    const query = `
      UPDATE booking
      SET ${setClause}
      WHERE booking_id = $${keys.length + 1}
      RETURNING *;
    `;

    const result = await db.query(query, [...values, id]);
    return result.rows[0];
  }

  async remove(id) {
    const query = `DELETE FROM booking WHERE id = ${id}`;
    const result = await db.query(query);
    return result;
  }
}

module.exports = new BookingsRepository();
