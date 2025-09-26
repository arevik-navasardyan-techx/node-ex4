const guestsService = require("../services/guests.service");

class GuestsController {
  async getAll(req, res, next) {
    try {
      const rawRes = await guestsService.getAll();
      res.json(rawRes);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      console.log("In guests controller");
      const rawRes = await guestsService.getById(req.params.id);
      res.json(rawRes);
    } catch (err) {
      console.log("Guest controller catch error");
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const response = await guestsService.create(req.body);
      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const response = await guestsService.update(req.params.id, req.body);
      res.json(response);
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      await guestsService.delete(req.params.id);
      res.status(204).end();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new GuestsController();
