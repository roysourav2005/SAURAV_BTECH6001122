import Task from '../models/Task.js';
import { ErrorResponse } from '../utils/errorResponse.js';

export const createTask = async (taskData, userId) => {
  const task = await Task.create({
    ...taskData,
    user: userId,
  });

  return await Task.findById(task._id);
};

export const getTasks = async (userId, status = null) => {
  const query = { user: userId };
  if (status) {
    query.status = status;
  }

  const tasks = await Task.find(query).sort({ createdAt: -1 });
  return tasks;
};

export const getTaskById = async (taskId, userId) => {
  const task = await Task.findOne({ _id: taskId, user: userId });

  if (!task) {
    throw new ErrorResponse('Task not found', 404);
  }

  return task;
};

export const updateTask = async (taskId, userId, updateData) => {
  const task = await Task.findOneAndUpdate(
    { _id: taskId, user: userId },
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!task) {
    throw new ErrorResponse('Task not found', 404);
  }

  return task;
};

export const deleteTask = async (taskId, userId) => {
  const task = await Task.findOneAndDelete({ _id: taskId, user: userId });

  if (!task) {
    throw new ErrorResponse('Task not found', 404);
  }

  return task;
};
