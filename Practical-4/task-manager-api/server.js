const express = require('express');
const logger = require('./middleware/logger');
const validateContentType = require('./middleware/validateContentType');
const taskRoutes = require('./routes/tasks');
const { notFoundHandler, globalErrorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Request Logging Middleware (Applied globally)
app.use(logger);

// 2. Content-Type Header Validation Middleware (POST/PUT check)
app.use(validateContentType);

// 3. Built-in Body Parser Middleware
app.use(express.json());

// 4. Root Route / API Status
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to the Task Management REST API (Practical 4)',
    status: 'running',
    endpoints: {
      getAllTasks: 'GET /tasks',
      getTaskById: 'GET /tasks/:id',
      createTask: 'POST /tasks',
      updateTask: 'PUT /tasks/:id',
      deleteTask: 'DELETE /tasks/:id'
    }
  });
});

// 5. Task REST API Routes
app.use('/tasks', taskRoutes);

// 6. 404 Route Handler for undefined routes
app.use(notFoundHandler);

// 7. Global Error Handler Middleware (MUST be the final app.use)
app.use(globalErrorHandler);

// Start Express server
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (http://localhost:${PORT})`);
});

module.exports = { app, server };
