/**
 * Content-Type Header Validation Middleware
 * Rejects POST and PUT requests that do not specify Content-Type: application/json.
 */
const validateContentType = (req, res, next) => {
  if (['POST', 'PUT'].includes(req.method)) {
    const contentType = req.headers['content-type'];
    if (!contentType || !contentType.includes('application/json')) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'Content-Type header must be application/json for POST and PUT requests.'
      });
    }
  }
  next();
};

module.exports = validateContentType;
