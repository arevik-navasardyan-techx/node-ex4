class HttpError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

class BadRequest extends HttpError {
  constructor(message = "Bad Request") {
    super(message, 400);
  }
}

class Unauthorized extends HttpError {
  constructor(message = "Unauthorized") {
    super(message, 401);
  }
}

class NotFound extends HttpError {
  constructor(message = "Not Found") {
    super(message, 404);
  }
}

class Conflict extends HttpError {
  constructor(message = "Conflict") {
    super(message, 409);
  }
}

module.exports = {
  BadRequest,
  Unauthorized,
  NotFound,
  Conflict,
  HttpError,
};
