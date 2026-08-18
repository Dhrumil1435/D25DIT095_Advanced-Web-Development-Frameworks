const express = require('express');
const router = express.Router();
const {
  validateTaskId,
  validateCreateTask,
  validateUpdateTask
} = require('../middleware/validateTask');

// In-memory task storage array
let tasks = [
  {
    id: 1,
    title: 'Complete Practical 4',
    description: 'Build RESTful API with Node.js and Express',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Review Middleware Concepts',
    description: 'Understand request lifecycle and custom middleware pipeline',
    completed: true,
    createdAt: new Date().toISOString()
  }
];

let nextId = 3;

/**
 * @route   GET /tasks
 * @desc    Get all tasks
 * @access  Public
 */
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
});

/**
 * @route   GET /tasks/:id
 * @desc    Get single task by ID
 * @access  Public
 */
router.get('/:id', validateTaskId, (req, res) => {
  const task = tasks.find((t) => t.id === req.taskId);
  if (!task) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Task with ID ${req.taskId} not found.`
    });
  }
  res.status(200).json({
    success: true,
    data: task
  });
});

/**
 * @route   POST /tasks
 * @desc    Create a new task
 * @access  Public
 */
router.post('/', validateCreateTask, (req, res) => {
  const { title, description = '' } = req.body;

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: description.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: newTask
  });
});

/**
 * @route   PUT /tasks/:id
 * @desc    Update an existing task by ID
 * @access  Public
 */
router.put('/:id', validateTaskId, validateUpdateTask, (req, res) => {
  const taskIndex = tasks.findIndex((t) => t.id === req.taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Task with ID ${req.taskId} not found.`
    });
  }

  const { title, description, completed } = req.body;

  if (title !== undefined) {
    tasks[taskIndex].title = title.trim();
  }
  if (description !== undefined) {
    tasks[taskIndex].description = description.trim();
  }
  if (completed !== undefined) {
    tasks[taskIndex].completed = completed;
  }

  tasks[taskIndex].updatedAt = new Date().toISOString();

  res.status(200).json({
    success: true,
    message: `Task with ID ${req.taskId} updated successfully.`,
    data: tasks[taskIndex]
  });
});

/**
 * @route   DELETE /tasks/:id
 * @desc    Delete a task by ID
 * @access  Public
 */
router.delete('/:id', validateTaskId, (req, res) => {
  const taskIndex = tasks.findIndex((t) => t.id === req.taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Task with ID ${req.taskId} not found.`
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: `Task with ID ${req.taskId} deleted successfully.`,
    data: deletedTask
  });
});

module.exports = router;
