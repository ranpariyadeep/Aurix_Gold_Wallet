import authService from '../services/authService.js';
import { RESPONSE_CODES, ERROR_MESSAGES } from '../config/constants.js';

export const authController = {
  // Register controller
  register: async (req, res, next) => {
    try {
      const { firstName, lastName, email, password, confirmPassword } = req.body;

      // Validate input
      if (!firstName || !lastName || !email || !password) {
        return res.status(RESPONSE_CODES.BAD_REQUEST).json({
          success: false,
          message: 'All fields are required',
        });
      }

      if (password !== confirmPassword) {
        return res.status(RESPONSE_CODES.BAD_REQUEST).json({
          success: false,
          message: 'Passwords do not match',
        });
      }

      const result = await authService.register({
        firstName,
        lastName,
        email,
        password,
      });

      res.status(RESPONSE_CODES.CREATED).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  },

  // Login controller
  login: async (req, res, next) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(RESPONSE_CODES.BAD_REQUEST).json({
          success: false,
          message: 'Email and password are required',
        });
      }

      const result = await authService.login(email, password);

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        ...result,
      });
    } catch (error) {
      if (error.message === ERROR_MESSAGES.INVALID_CREDENTIALS) {
        return res.status(RESPONSE_CODES.UNAUTHORIZED).json({
          success: false,
          message: error.message,
        });
      }
      next(error);
    }
  },

  // Get current user
  getCurrentUser: async (req, res, next) => {
    try {
      const user = await authService.getUserById(req.user.id);

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        user,
      });
    } catch (error) {
      next(error);
    }
  },

  // Update profile
  updateProfile: async (req, res, next) => {
    try {
      const { firstName, lastName, phone, address } = req.body;

      const updateData = {};
      if (firstName) updateData.firstName = firstName;
      if (lastName) updateData.lastName = lastName;
      if (phone) updateData.phone = phone;
      if (address) updateData.address = address;

      const result = await authService.updateProfile(req.user.id, updateData);

      res.status(RESPONSE_CODES.SUCCESS).json({
        success: true,
        ...result,
      });
    } catch (error) {
      next(error);
    }
  },
};

export default authController;
