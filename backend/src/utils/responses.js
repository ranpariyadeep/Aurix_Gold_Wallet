import { RESPONSE_CODES } from '../config/constants.js';

export const apiResponse = {
  // Success response
  success: (data = {}, message = 'Success', statusCode = RESPONSE_CODES.SUCCESS) => {
    return {
      statusCode,
      body: {
        success: true,
        message,
        data,
        timestamp: new Date().toISOString(),
      },
    };
  },

  // Error response
  error: (message = 'Error', statusCode = RESPONSE_CODES.INTERNAL_ERROR, errors = null) => {
    return {
      statusCode,
      body: {
        success: false,
        message,
        errors,
        timestamp: new Date().toISOString(),
      },
    };
  },

  // Created response
  created: (data = {}, message = 'Created successfully') => {
    return apiResponse.success(data, message, RESPONSE_CODES.CREATED);
  },

  // Bad request response
  badRequest: (message = 'Bad request', errors = null) => {
    return apiResponse.error(message, RESPONSE_CODES.BAD_REQUEST, errors);
  },

  // Unauthorized response
  unauthorized: (message = 'Unauthorized') => {
    return apiResponse.error(message, RESPONSE_CODES.UNAUTHORIZED);
  },

  // Forbidden response
  forbidden: (message = 'Forbidden') => {
    return apiResponse.error(message, RESPONSE_CODES.FORBIDDEN);
  },

  // Not found response
  notFound: (message = 'Not found') => {
    return apiResponse.error(message, RESPONSE_CODES.NOT_FOUND);
  },

  // Conflict response
  conflict: (message = 'Conflict') => {
    return apiResponse.error(message, RESPONSE_CODES.CONFLICT);
  },

  // Internal error response
  internalError: (message = 'Internal server error', errors = null) => {
    return apiResponse.error(message, RESPONSE_CODES.INTERNAL_ERROR, errors);
  },

  // Paginated response
  paginated: (data, total, page, limit) => {
    return {
      statusCode: RESPONSE_CODES.SUCCESS,
      body: {
        success: true,
        data,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit),
        },
        timestamp: new Date().toISOString(),
      },
    };
  },
};

export default apiResponse;
