const db = require("../connection");

class RoomsRepository {
  async findAll() {
    console.log("In rooms repository");
    const result = await db.query("SELECT * FROM room");
    console.log(result.rows);
    return result.rows;
  }

  async findById(id) {
    console.log("In room repository");
    const result = await db.query("SELECT * FROM room WHERE room_id = $1", [
      Number(id),
    ]);
    return result.rows[0];
  }

  async create(room) {
    const { room_number, floor, status } = room;

    const query = `
          INSERT INTO room 
            (room_number, floor, status)
          VALUES ($1, $2, $3)
          RETURNING *;
        `;

    const result = await db.query(query, [room_number, floor, status]);

    return result.rows[0];
  }

  async update(id, changes) {
    const keys = Object.keys(changes);
    const values = Object.values(changes);
    const setClause = keys.map((key, idx) => `${key} = $${idx + 1}`).join(", ");
    const query = `
          UPDATE room
          SET ${setClause}
          WHERE room_id = $${keys.length + 1}
          RETURNING *;
        `;

    const result = await db.query(query, [...values, id]);
    return result.rows[0];
  }

  async remove(id) {
    const query = `DELETE FROM room WHERE room_id = $1 RETURNING *`;
    const result = await db.query(query, [id]);
    return result;
  }
}

module.exports = new RoomsRepository();
