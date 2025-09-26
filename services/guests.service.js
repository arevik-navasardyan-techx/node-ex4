const guestsRepo = require("../repositories/guests.repository");
const { NotFound, BadRequest } = require("../utils/http-errors");

class GuestsService {
  async getAll() {
    const data = guestsRepo.findAll();
    return data;
  }

  async getById(id) {
    console.log(id);
    const guest = await guestsRepo.findById(id);
    if (!guest) throw new NotFound("Guest not found");
    return guest;
  }

  async create(guest) {
    if (!guest.first_name || !guest.last_name || !guest.email) {
      throw new BadRequest("Missing required fields");
    }
    const data = await guestsRepo.create({
      ...guest,
      guest_id: Date.now().toString(),
    });

    return data;
  }

  async update(id, data) {
    const updated = await guestsRepo.update(id, data);
    if (!updated) throw new NotFound("Guest not found");
    return updated;
  }

  async delete(id) {
    const deleted = await guestsRepo.remove(id);
    if (!deleted) throw new NotFound("Guest not found");
    return deleted;
  }
}

module.exports = new GuestsService();
