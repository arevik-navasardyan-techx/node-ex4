const roomsService = require("../services/rooms.service");

class RoomsController {
  async getAll(req, res, next) {
    try {
      const rawRes = await roomsService.getAll();
      res.json(rawRes);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const rawRes = await roomsService.getById(req.params.id);
      res.json(rawRes);
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const response = await roomsService.create(req.body);
      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const response = await roomsService.update(req.params.id, req.body);
      res.json(response);
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      await roomsService.delete(req.params.id);
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new RoomsController();
