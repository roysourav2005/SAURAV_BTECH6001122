import { asyncHandler } from '../utils/asyncHandler.js';
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from '../services/taskService.js';

export const createTaskHandler = asyncHandler(async (req, res) => {
  const task = await createTask(req.body, req.user._id);

  res.status(201).json({
    success: true,
    data: task,
  });
});

export const getTasksHandler = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const tasks = await getTasks(req.user._id, status);

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

export const getTaskByIdHandler = asyncHandler(async (req, res) => {
  const task = await getTaskById(req.params.id, req.user._id);

  res.status(200).json({
    success: true,
    data: task,
  });
});

export const updateTaskHandler = asyncHandler(async (req, res) => {
  const task = await updateTask(req.params.id, req.user._id, req.body);

  res.status(200).json({
    success: true,
    data: task,
  });
});

export const deleteTaskHandler = asyncHandler(async (req, res) => {
  await deleteTask(req.params.id, req.user._id);

  res.status(200).json({
    success: true,
    message: 'Task deleted successfully',
  });
});
