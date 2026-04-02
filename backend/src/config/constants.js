// Transaction types
export const TRANSACTION_TYPES = {
  BUY: 'buy',
  SELL: 'sell',
  TRANSFER: 'transfer',
};

// User roles
export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin',
};

// API Response codes
export const RESPONSE_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_ERROR: 500,
};

// Error messages
export const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Invalid email or password',
  USER_EXISTS: 'User with this email already exists',
  USER_NOT_FOUND: 'User not found',
  INVALID_TOKEN: 'Invalid or expired token',
  INSUFFICIENT_BALANCE: 'Insufficient balance for this transaction',
  INSUFFICIENT_GOLD: 'Insufficient gold balance',
  INVALID_AMOUNT: 'Invalid transaction amount',
  TRANSACTION_FAILED: 'Transaction failed. Please try again',
  INTERNAL_ERROR: 'Internal server error',
  UNAUTHORIZED: 'Unauthorized access',
  NOT_FOUND: 'Resource not found',
};

// Success messages
export const SUCCESS_MESSAGES = {
  USER_CREATED: 'User created successfully',
  LOGIN_SUCCESS: 'Login successful',
  BUY_SUCCESS: 'Gold purchased successfully',
  SELL_SUCCESS: 'Gold sold successfully',
  TRANSFER_SUCCESS: 'Gold transferred successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
};

// Validation constraints
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  MIN_TRANSACTION_AMOUNT: 0.01,
  MAX_TRANSACTION_AMOUNT: 1000000,
  MIN_GOLD_GRAMS: 0.01,
  MAX_GOLD_GRAMS: 1000000,
};

// Initial balances
export const INITIAL_BALANCES = {
  EUR: 1000,
  GOLD_GRAMS: 0,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
};

// Timeouts
export const TIMEOUTS = {
  DB_QUERY: 5000,
  API_REQUEST: 10000,
};
