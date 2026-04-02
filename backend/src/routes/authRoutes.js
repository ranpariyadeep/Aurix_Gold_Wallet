import express from 'express';
import { authController } from '../controllers/index.js';
import { authMiddleware } from '../middleware/index.js';
import { validate, schemas } from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.post('/register', validate(schemas.register), authController.register);
router.post('/login', validate(schemas.login), authController.login);

// Protected routes
router.get('/me', authMiddleware, authController.getCurrentUser);
router.put('/profile', authMiddleware, validate(schemas.updateProfile), authController.updateProfile);

export default router;
