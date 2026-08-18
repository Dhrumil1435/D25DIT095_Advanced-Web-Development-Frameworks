/**
 * Request Logging Middleware
 * Logs HTTP method, URL, and ISO timestamp for every incoming request.
 */
const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

module.exports = logger;
