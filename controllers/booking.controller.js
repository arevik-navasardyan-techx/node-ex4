const bookingsService = require("../services/bookings.service");

class BookingsController {
  async getAll(req, res, next) {
    console.log("In booking controller");
    try {
      const rawRes = await bookingsService.getAll();
      const result = res.json(rawRes);
      return result;
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const rawRes = await bookingsService.getById(req.params.id);
      const result = res.json(rawRes);
      return result;
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const response = await bookingsService.create(req.body);
      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const response = await bookingsService.update(req.params.id, req.body);
      res.json(response);
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      await bookingsService.delete(req.params.id);
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new BookingsController();
