// src/middlewares/errorHandler.js

const { Prisma } = require('@prisma/client');

function errorHandler(err, req, res, next) {
  console.error(err); // Log error ke console

  // Prisma error handling
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    return res.status(400).json({
      error: 'Database error',
      code: err.code,
      message: err.message,
    });
  }

  // Jika error sudah memiliki status dan message
  if (err.status && err.message) {
    return res.status(err.status).json({ error: err.message });
  }

  // Default error
  return res.status(500).json({
    error: 'Internal Server Error',
  });
}

module.exports = errorHandler;
