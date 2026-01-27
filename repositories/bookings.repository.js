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
    // guest_id, room_id, check_in_date, check_out_date, num_guests, status
    const {
      guest_id,
      room_id,
      check_in_date,
      check_out_date,
      num_guests,
      status,
    } = booking;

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
    const keys = Object.keys(changes);
    const values = Object.values(changes);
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
    const query = `DELETE FROM booking WHERE booking_id = $1 RETURNING *`;
    const result = await db.query(query, [id]);
    return result;
  }
}

module.exports = new BookingsRepository();
