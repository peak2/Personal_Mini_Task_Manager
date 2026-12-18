
const Task = require('../models/task');

// Fields clients are allowed to create or update.
const allowedFields = [
  'name',
  'description',
  'completed',
  'priority',
  'dueDate',
];

// Validate incoming task data.
const validateTaskData = (body, isUpdate = false) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'Request body must be a valid JSON object';
  }

  const submittedFields = Object.keys(body);

  // Reject fields that are not permitted.
  const invalidFields = submittedFields.filter(
    (field) => !allowedFields.includes(field)
  );

  if (invalidFields.length > 0) {
    return `Invalid field(s): ${invalidFields.join(', ')}`;
  }

  // Reject empty update requests.
  if (isUpdate && submittedFields.length === 0) {
    return 'Please provide at least one field to update';
  }

  // A task name is required during creation.
  if (!isUpdate && !Object.prototype.hasOwnProperty.call(body, 'name')) {
    return 'Please provide a task name';
  }

  // Validate name.
  if (Object.prototype.hasOwnProperty.call(body, 'name')) {
    if (typeof body.name !== 'string' || !body.name.trim()) {
      return 'Task name is required and must be a non-empty string';
    }

    if (body.name.trim().length > 100) {
      return 'Task name cannot exceed 100 characters';
    }
  }

  // Validate description.
  if (Object.prototype.hasOwnProperty.call(body, 'description')) {
    if (typeof body.description !== 'string') {
      return 'Description must be a string';
    }

    if (body.description.trim().length > 500) {
      return 'Description cannot exceed 500 characters';
    }
  }

  // Validate completed.
  if (Object.prototype.hasOwnProperty.call(body, 'completed')) {
    if (typeof body.completed !== 'boolean') {
      return 'Completed must be either true or false';
    }
  }

  // Validate priority.
  if (Object.prototype.hasOwnProperty.call(body, 'priority')) {
    const validPriorities = ['low', 'medium', 'high'];

    if (!validPriorities.includes(body.priority)) {
      return 'Priority must be low, medium, or high';
    }
  }

  // Validate dueDate.
  if (Object.prototype.hasOwnProperty.call(body, 'dueDate')) {
    if (body.dueDate !== null) {
      if (
        typeof body.dueDate !== 'string' ||
        !body.dueDate.trim() ||
        Number.isNaN(Date.parse(body.dueDate))
      ) {
        return 'Due date must be a valid date or null';
      }
    }
  }

  return null;
};

// Handle controller errors consistently.
const handleControllerError = (res, error) => {
  if (
    error.name === 'ValidationError' ||
    error.name === 'CastError'
  ) {
    return res.status(400).json({
      message: error.message,
    });
  }

  console.error(error);

  return res.status(500).json({
    message: 'Internal server error',
  });
};

// Get all tasks.
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({});

    return res.status(200).json({
      message: 'Successfully retrieved all tasks',
      tasks,
    });

  } catch (error) {
    return handleControllerError(res, error);
  }
};

// Create a task.
const createTask = async (req, res) => {
  try {
    const validationError = validateTaskData(req.body);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    const task = await Task.create(req.body);

    return res.status(201).json({
      message: 'Successfully created task',
      task,
    });

  } catch (error) {
    return handleControllerError(res, error);
  }
};

// Get a single task.
const getTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;

    const task = await Task.findOne({ _id: taskID });

    if (!task) {
      return res.status(404).json({
        message: `No task with id: ${taskID}`,
      });
    }

    return res.status(200).json({
      message: 'Successfully retrieved task',
      task,
    });

  } catch (error) {
    return handleControllerError(res, error);
  }
};

// Delete a task.
const deleteTask = async (req, res) => {
  try {
    const { id: taskID } = req.params;

    const task = await Task.findOneAndDelete({ _id: taskID });

    if (!task) {
      return res.status(404).json({
        message: `No task with id: ${taskID}`,
      });
    }

    return res.status(200).json({
      message: 'Successfully deleted task',
      task,
    });

  } catch (error) {
    return handleControllerError(res, error);
  }
};

// Update a task.
const updateTask = async (req, res) => {
  try {
    const validationError = validateTaskData(req.body, true);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    const { id: taskID } = req.params;

    const task = await Task.findOneAndUpdate(
      { _id: taskID },
      req.body,
      {
        returnDocument: 'after',
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({
        message: `No task with id: ${taskID}`,
      });
    }

    return res.status(200).json({
      message: 'Task updated successfully',
      task,
    });

  } catch (error) {
    return handleControllerError(res, error);
  }
};

module.exports = {
  getAllTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
};