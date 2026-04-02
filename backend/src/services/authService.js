import User from '../models/User.js';
import Wallet from '../models/Wallet.js';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from '../config/constants.js';

export const authService = {
  // Register new user
  register: async (userData) => {
    try {
      const { firstName, lastName, email, password } = userData;

      // Check if user already exists
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        throw new Error(ERROR_MESSAGES.USER_EXISTS);
      }

      // Create user
      const user = await User.create({
        firstName,
        lastName,
        email,
        password,
      });

      // Create wallet for user
      await Wallet.create({
        userId: user._id,
        eurBalance: 1000,
        goldBalance: 0,
      });

      // Generate token
      const token = jwt.sign({ id: user._id }, env.JWT_SECRET, {
        expiresIn: env.JWT_EXPIRY,
      });

      return {
        message: SUCCESS_MESSAGES.USER_CREATED,
        user: user.getProfile(),
        token,
      };
    } catch (error) {
      throw error;
    }
  },

  // Login user
  login: async (email, password) => {
    try {
      // Find user and select password
      const user = await User.findOne({ email }).select('+password');
      if (!user) {
        throw new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
      }

      // Check password
      const isPasswordValid = await user.matchPassword(password);
      if (!isPasswordValid) {
        throw new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
      }

      // Update last login
      user.lastLogin = new Date();
      await user.save();

      // Generate token
      const token = jwt.sign({ id: user._id }, env.JWT_SECRET, {
        expiresIn: env.JWT_EXPIRY,
      });

      return {
        message: SUCCESS_MESSAGES.LOGIN_SUCCESS,
        user: user.getProfile(),
        token,
      };
    } catch (error) {
      throw error;
    }
  },

  // Get user by ID
  getUserById: async (userId) => {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error(ERROR_MESSAGES.USER_NOT_FOUND);
      }
      return user.getProfile();
    } catch (error) {
      throw error;
    }
  },

  // Update user profile
  updateProfile: async (userId, updateData) => {
    try {
      const user = await User.findByIdAndUpdate(userId, updateData, {
        new: true,
        runValidators: true,
      });

      if (!user) {
        throw new Error(ERROR_MESSAGES.USER_NOT_FOUND);
      }

      return {
        message: SUCCESS_MESSAGES.PROFILE_UPDATED,
        user: user.getProfile(),
      };
    } catch (error) {
      throw error;
    }
  },

  // Verify JWT token
  verifyToken: (token) => {
    try {
      const decoded = jwt.verify(token, env.JWT_SECRET);
      return decoded;
    } catch (error) {
      throw new Error(ERROR_MESSAGES.INVALID_TOKEN);
    }
  },
};

export default authService;
