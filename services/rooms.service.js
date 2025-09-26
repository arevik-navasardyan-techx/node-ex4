const roomsRepo = require("../repositories/rooms.repository");
const { BadRequest, NotFound } = require("../utils/http-errors");

class RoomsService {
  async getAll() {
    const data = await roomsRepo.findAll();
    return data;
  }

  async getById(id) {
    const room = await roomsRepo.findById(id);
    if (!room) throw new NotFound("Room not found");
    return room;
  }

  async create(room) {
    if (!room.room_number || !room.floor || !room.status) {
      throw new BadRequest("Missing required fields");
    }
    const newRoom = { ...room, room_id: Date.now().toString() };
    const data = await roomsRepo.create(newRoom);
    return data;
  }

  async update(id, data) {
    const updated = await roomsRepo.update(id, data);
    if (!updated) throw new NotFound("Room not found");
    return updated;
  }

  async delete(id) {
    const deleted = await roomsRepo.remove(id);
    if (!deleted) throw new NotFound("Room not found");
    return deleted;
  }
}

module.exports = new RoomsService();
