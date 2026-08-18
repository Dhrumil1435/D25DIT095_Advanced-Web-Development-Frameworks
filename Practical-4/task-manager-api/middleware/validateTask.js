/**
 * Task Parameter & Payload Validation Middleware
 */

// Route-specific middleware validating numeric task ID format
const validateTaskId = (req, res, next) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id) || id <= 0) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Invalid task ID format. Task ID must be a positive integer.'
    });
  }
  req.taskId = id;
  next();
};

// Payload middleware validating task creation payload
const validateCreateTask = (req, res, next) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Task title is required and cannot be empty.'
    });
  }
  next();
};

// Payload middleware validating task update payload
const validateUpdateTask = (req, res, next) => {
  const { title, completed } = req.body;
  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Task title must be a non-empty string.'
    });
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Completed status must be a boolean.'
    });
  }
  next();
};

module.exports = {
  validateTaskId,
  validateCreateTask,
  validateUpdateTask
};
