import { RESPONSE_CODES, ERROR_MESSAGES } from '../config/constants.js';

export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(RESPONSE_CODES.BAD_REQUEST).json({
      success: false,
      message: 'Validation error',
      errors: messages,
    });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(RESPONSE_CODES.CONFLICT).json({
      success: false,
      message: `${field} already exists`,
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(RESPONSE_CODES.UNAUTHORIZED).json({
      success: false,
      message: ERROR_MESSAGES.INVALID_TOKEN,
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(RESPONSE_CODES.UNAUTHORIZED).json({
      success: false,
      message: 'Token expired',
    });
  }

  // MongoDB / connection errors
  if (
    err.message?.includes('buffering timed out') ||
    err.message?.includes('failed to connect') ||
    err.name === 'MongoNetworkError'
  ) {
    return res.status(503).json({
      success: false,
      message: 'Database unavailable. Please check your MongoDB connection or try again later.',
      details: err.message,
    });
  }

  // Custom error messages
  if (err.message === ERROR_MESSAGES.USER_EXISTS) {
    return res.status(RESPONSE_CODES.CONFLICT).json({
      success: false,
      message: err.message,
    });
  }

  if (err.message === ERROR_MESSAGES.USER_NOT_FOUND) {
    return res.status(RESPONSE_CODES.NOT_FOUND).json({
      success: false,
      message: err.message,
    });
  }

  if (err.message === ERROR_MESSAGES.INSUFFICIENT_BALANCE || err.message === ERROR_MESSAGES.INSUFFICIENT_GOLD) {
    return res.status(RESPONSE_CODES.CONFLICT).json({
      success: false,
      message: err.message,
    });
  }

  // Default error
  res.status(err.statusCode || RESPONSE_CODES.INTERNAL_ERROR).json({
    success: false,
    message: err.message || ERROR_MESSAGES.INTERNAL_ERROR,
  });
};

export default errorHandler;
