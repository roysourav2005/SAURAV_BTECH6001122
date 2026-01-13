import express from 'express';
import {
  createTaskHandler,
  getTasksHandler,
  getTaskByIdHandler,
  updateTaskHandler,
  deleteTaskHandler,
} from '../controllers/taskController.js';
import { protect } from '../middlewares/authMiddleware.js';
import {
  validate,
  taskValidator,
  updateTaskValidator,
} from '../utils/validators.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router
  .route('/')
  .post(validate(taskValidator), createTaskHandler)
  .get(getTasksHandler);

router
  .route('/:id')
  .get(getTaskByIdHandler)
  .put(validate(updateTaskValidator), updateTaskHandler)
  .delete(deleteTaskHandler);

export default router;
