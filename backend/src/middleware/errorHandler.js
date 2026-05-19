const { error } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.path} — ${err.message}`);

  // Prisma unique constraint
  if (err.code === 'P2002') {
    return error(res, 'A record with this value already exists.', 409);
  }
  // Prisma record not found
  if (err.code === 'P2025') {
    return error(res, 'Record not found.', 404);
  }
  // JWT errors
  if (err.name === 'JsonWebTokenError') return error(res, 'Invalid token.', 401);
  if (err.name === 'TokenExpiredError') return error(res, 'Token expired.', 401);

  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production' && statusCode === 500
      ? 'Internal server error.'
      : err.message || 'Internal server error.';

  return error(res, message, statusCode);
};

module.exports = { errorHandler };
