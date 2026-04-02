import app from './src/app.js';
import { connectDB } from './src/config/database.js';
import env from './src/config/env.js';
import { logger } from './src/utils/index.js';

const PORT = env.PORT || 5000;

// Connect to database
connectDB();

// Start server
const server = app.listen(PORT, () => {
  logger.info(`🚀 Aurix Backend is running on http://localhost:${PORT}`);
  logger.info(`📦 Environment: ${env.NODE_ENV}`);
  logger.info(`💾 Database: ${env.MONGO_URI}`);
});

// Graceful shutdown
const gracefulShutdown = () => {
  logger.warn('Shutting down gracefully...');
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error('Force shutting down');
    process.exit(1);
  }, 10000);
};

// Handle termination signals
process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  logger.error('Uncaught Exception:', error);
  gracefulShutdown();
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Unhandled Rejection at:', { promise, reason });
  gracefulShutdown();
});

export default server;
