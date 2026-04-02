import authService from '../services/authService.js';
import { RESPONSE_CODES, ERROR_MESSAGES } from '../config/constants.js';

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(RESPONSE_CODES.UNAUTHORIZED).json({
        success: false,
        message: 'No token provided',
      });
    }

    const decoded = authService.verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(RESPONSE_CODES.UNAUTHORIZED).json({
      success: false,
      message: ERROR_MESSAGES.INVALID_TOKEN,
    });
  }
};

export default authMiddleware;
