function errorHandler(err, req, res, next) {
  console.log("In error middleware");
  res.status(err.status || 500).json({
    error: err.name || "InternalError",
    message: err.message || "Something went wrong",
  });
  next();
}

module.exports = errorHandler;
