/**
 * 404 Not Found & Global Error Handling Middleware
 */

// 404 handler for undefined routes
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
};

// Global Error Handler middleware (4 arguments required by Express)
const globalErrorHandler = (err, req, res, next) => {
  console.error('[Error Pipeline]', err.stack || err);

  const statusCode = err.statusCode || err.status || 500;
  res.status(statusCode).json({
    error: err.name || 'Internal Server Error',
    message: err.message || 'Something went wrong on the server.'
  });
};

module.exports = {
  notFoundHandler,
  globalErrorHandler
};
