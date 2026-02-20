import { Request, Response, NextFunction } from 'express';
import { taskStorage } from '../models/task.storage';
import { CreateTaskDTO } from '../models/dto/create-task.dto';
import { UpdateTaskDTO } from '../models/dto/update-task.dto';
import { TaskStatus, TaskPriority } from '../models/task.model';
import { NotFoundError } from '../middleware/errors';

/**
 * Get all tasks with optional sorting
 * @route GET /api/tasks?sortBy=priority or GET /api/tasks?sortBy=dueDate
 */
export const getAllTasks = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { sortBy } = req.query;
    
    // Validate sortBy parameter
    if (sortBy && sortBy !== 'priority' && sortBy !== 'dueDate') {
      throw new NotFoundError('Invalid sortBy parameter. Use "priority" or "dueDate"');
    }

    const tasks = taskStorage.findAllSorted(sortBy as 'priority' | 'dueDate' | undefined);
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single task by ID
 * @route GET /api/tasks/:id
 */
export const getTaskById = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { id } = req.params;
    const task = taskStorage.findById(id);

    if (!task) {
      throw new NotFoundError(`Task with ID ${id} not found`);
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new task
 * @route POST /api/tasks
 */
export const createTask = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const taskData: CreateTaskDTO = req.body;
    const newTask = taskStorage.create(taskData);
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
};

/**
 * Update a task
 * @route PUT /api/tasks/:id
 */
export const updateTask = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { id } = req.params;
    const updates: UpdateTaskDTO = req.body;

    const updatedTask = taskStorage.update(id, updates);

    if (!updatedTask) {
      throw new NotFoundError(`Task with ID ${id} not found`);
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

/**
 * Update task status only
 * @route PATCH /api/tasks/:id/status
 */
export const updateTaskStatus = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      throw new NotFoundError('Status is required');
    }

    const updatedTask = taskStorage.update(id, { status });

    if (!updatedTask) {
      throw new NotFoundError(`Task with ID ${id} not found`);
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete a task
 * @route DELETE /api/tasks/:id
 */
export const deleteTask = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { id } = req.params;
    const deleted = taskStorage.delete(id);

    if (!deleted) {
      throw new NotFoundError(`Task with ID ${id} not found`);
    }

    res.status(200).json({ 
      message: 'Task deleted successfully',
      id 
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Filter tasks by status
 * @route GET /api/tasks/filter/status/:status
 */
export const getTasksByStatus = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { status } = req.params;
    const tasks = taskStorage.filterByStatus(status as TaskStatus);
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

/**
 * Filter tasks by priority
 * @route GET /api/tasks/filter/priority/:priority
 */
export const getTasksByPriority = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { priority } = req.params;
    const tasks = taskStorage.filterByPriority(priority as TaskPriority);
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};
