// middlewares/errorHandler.js

module.exports = function errorHandler(err, req, res, next) {
  console.error(err.stack);

  if (res.headersSent) {
    return next(err);
  }

  res.status(500).json({ error: err.message || "Internal Server Error" });
};
