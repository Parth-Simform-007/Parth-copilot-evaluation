import { Router } from 'express';
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  getTasksByStatus,
  getTasksByPriority
} from '../controllers/task.controller';
import {
  validateCreateTask,
  validateUpdateTask,
  validateTaskId,
  validateStatus,
  validatePriority
} from '../middleware/validation';

const router = Router();

// Filter routes (must come before /:id to avoid conflicts)
router.get('/filter/status/:status', getTasksByStatus);
router.get('/filter/priority/:priority', getTasksByPriority);

// CRUD routes
router.get('/', getAllTasks);
router.get('/:id', validateTaskId, getTaskById);
router.post('/', validateCreateTask, createTask);
router.put('/:id', validateTaskId, validateUpdateTask, updateTask);
router.patch('/:id/status', validateTaskId, updateTaskStatus);
router.delete('/:id', validateTaskId, deleteTask);

export default router;
