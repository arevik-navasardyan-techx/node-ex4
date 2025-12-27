const bookingsRepo = require("../repositories/bookings.repository");
const roomsRepo = require("../repositories/rooms.repository");
const { BadRequest, NotFound, Conflict } = require("../utils/http-errors");

class BookingsService {
  async getAll() {
    const data = await bookingsRepo.findAll();
    return data;
  }

  async getById(id) {
    const booking = await bookingsRepo.findById(id);
    if (!booking) throw new NotFound("Booking not found");
    return booking;
  }

  async create(booking) {
    console.log("In booking service");
    if (
      !booking.guest_id ||
      !booking.room_id ||
      !booking.check_in_date ||
      !booking.check_out_date ||
      !booking.num_guests
    ) {
      throw new BadRequest("Missing required booking fields");
    }

    const room = await roomsRepo.findById(booking.room_id);
    if (!room) throw new NotFound("Room does not exist");

    if (room.status !== "available") {
      throw new Error("Room is not available");
    }

    const newBooking = {
      ...booking,
      booking_id: Date.now().toString(),
      status: "reserved",
    };
    return bookingsRepo.create(newBooking);
  }

  async update(id, data) {
    const updated = await bookingsRepo.update(id, data);
    if (!updated) throw new NotFound("Booking not found");
    return updated;
  }

  async delete(id) {
    const deleted = await bookingsRepo.remove(id);
    if (!deleted) throw new NotFound("Booking not found");
    return deleted;
  }
}

module.exports = new BookingsService();
