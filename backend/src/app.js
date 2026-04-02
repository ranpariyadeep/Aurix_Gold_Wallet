import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import 'express-async-errors';

import env from './config/env.js';
import { errorHandler } from './middleware/index.js';
import { logger } from './utils/index.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import walletRoutes from './routes/walletRoutes.js';
import transactionRoutes from './routes/transactionRoutes.js';

const app = express();

// ============ MIDDLEWARE ============

// Security middleware
app.use(helmet());

// CORS
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        callback(null, true);
        return;
      }

      if (Array.isArray(env.CORS_ORIGIN) && env.CORS_ORIGIN.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('CORS policy: No access from origin ' + origin));
      }
    },
    credentials: true,
  })
);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP logger
app.use(
  morgan((tokens, req, res) => {
    const status = tokens.status(req, res);
    const method = tokens.method(req, res);
    const url = tokens.url(req, res);
    const duration = tokens['response-time'](req, res);

    logger.httpRequest(method, url, status, Math.round(duration));
    return null;
  })
);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Aurix API is running',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
  });
});

// ============ ROUTES ============

const API_PREFIX = '/api';

app.use(`${API_PREFIX}/auth`, authRoutes);
app.use(`${API_PREFIX}/wallet`, walletRoutes);
app.use(`${API_PREFIX}/transactions`, transactionRoutes);

// ============ 404 HANDLER ============

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path,
  });
});

// ============ ERROR HANDLER ============

app.use(errorHandler);

export default app;
