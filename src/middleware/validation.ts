import { Request, Response, NextFunction } from 'express';
import { ValidationError } from './errors';
import { TaskStatus, TaskPriority } from '../models/task.model';
import { sanitizeString, sanitizeObject } from '../utils/sanitize';

/**
 * Validate task title with enhanced rules
 */
export const validateTitle = (title: string): string => {
  if (!title || typeof title !== 'string') {
    throw new ValidationError('Validation failed: Title is required and must be a string');
  }

  // Sanitize first, then validate
  const sanitizedTitle = sanitizeString(title);
  const trimmedTitle = sanitizedTitle.trim();
  
  if (trimmedTitle.length === 0) {
    throw new ValidationError('Validation failed: Title cannot be empty or contain only whitespace');
  }
  
  if (trimmedTitle.length < 3) {
    throw new ValidationError(
      `Validation failed: Title must be at least 3 characters long (current: ${trimmedTitle.length})`
    );
  }

  if (trimmedTitle.length > 100) {
    throw new ValidationError(
      `Validation failed: Title must not exceed 100 characters (current: ${trimmedTitle.length})`
    );
  }

  // Check for invalid characters (only alphanumeric, spaces, and common punctuation)
  const validTitlePattern = /^[a-zA-Z0-9\s\-\_\.\,\!\?\:\;\(\)]+$/;
  if (!validTitlePattern.test(trimmedTitle)) {
    throw new ValidationError(
      'Validation failed: Title contains invalid characters. Only letters, numbers, spaces, and basic punctuation are allowed'
    );
  }

  return trimmedTitle;
};

/**
 * Validate task description with enhanced rules
 */
export const validateDescription = (description?: string): string | undefined => {
  if (description === undefined || description === null) {
    return undefined; // Description is optional
  }

  if (typeof description !== 'string') {
    throw new ValidationError('Validation failed: Description must be a string');
  }

  const trimmedDescription = description.trim();

  if (trimmedDescription.length > 500) {
    throw new ValidationError(
      `Validation failed: Description must not exceed 500 characters (current: ${trimmedDescription.length})`
    );
  }

  // Allow empty description (optional field)
  if (trimmedDescription.length === 0) {
    return '';
  }

  return sanitizeString(trimmedDescription);
};

/**
 * Validate task status with detailed error messages
 */
export const validateStatus = (status?: string): void => {
  if (status === undefined || status === null) {
    return; // Status is optional (has default)
  }

  const validStatuses = Object.values(TaskStatus);
  if (!validStatuses.includes(status as TaskStatus)) {
    throw new ValidationError(
      `Validation failed: Invalid status '${status}'. Allowed values are: ${validStatuses.join(', ')}`
    );
  }
};

/**
 * Validate task priority with detailed error messages
 */
export const validatePriority = (priority?: string): void => {
  if (priority === undefined || priority === null) {
    return; // Priority is optional (has default)
  }

  const validPriorities = Object.values(TaskPriority);
  if (!validPriorities.includes(priority as TaskPriority)) {
    throw new ValidationError(
      `Validation failed: Invalid priority '${priority}'. Allowed values are: ${validPriorities.join(', ')}`
    );
  }
};

/**
 * Validate due date
 */
export const validateDueDate = (dueDate?: string): Date | undefined => {
  if (dueDate === undefined || dueDate === null) {
    return undefined; // Due date is optional
  }

  if (typeof dueDate !== 'string') {
    throw new ValidationError('Validation failed: Due date must be a string in ISO 8601 format (e.g., 2026-02-25)');
  }

  // Try to parse the date
  const parsedDate = new Date(dueDate);

  // Check if date is valid
  if (isNaN(parsedDate.getTime())) {
    throw new ValidationError(
      `Validation failed: Invalid due date '${dueDate}'. Expected format: YYYY-MM-DD (e.g., 2026-02-25)`
    );
  }

  // Check if date is not in the past (optional business rule)
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time to start of day
  
  if (parsedDate < today) {
    throw new ValidationError(
      `Validation failed: Due date '${dueDate}' cannot be in the past`
    );
  }

  return parsedDate;
};

/**
 * Validate UUID format with detailed error message
 */
export const validateUUID = (id: string): void => {
  if (!id || typeof id !== 'string') {
    throw new ValidationError('Validation failed: Task ID is required and must be a string');
  }

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  
  if (!uuidRegex.test(id)) {
    throw new ValidationError(
      `Validation failed: Invalid task ID format '${id}'. Expected UUID v4 format (e.g., 550e8400-e29b-41d4-a716-446655440000)`
    );
  }
};

/**
 * Middleware to validate and sanitize create task request
 */
export const validateCreateTask = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // Validate and sanitize
    const sanitizedTitle = validateTitle(title);
    const sanitizedDescription = validateDescription(description);
    validateStatus(status);
    validatePriority(priority);
    const validatedDueDate = validateDueDate(dueDate);

    // Update request body with sanitized values
    req.body.title = sanitizedTitle;
    req.body.description = sanitizedDescription;
    if (validatedDueDate) {
      req.body.dueDate = validatedDueDate.toISOString();
    }

    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Middleware to validate and sanitize update task request
 */
export const validateUpdateTask = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // At least one field must be provided
    if (title === undefined && description === undefined && status === undefined && priority === undefined && dueDate === undefined) {
      throw new ValidationError(
        'Validation failed: At least one field (title, description, status, priority, or dueDate) must be provided for update'
      );
    }

    // Validate and sanitize provided fields
    if (title !== undefined) {
      req.body.title = validateTitle(title);
    }
    if (description !== undefined) {
      req.body.description = validateDescription(description);
    }
    if (status !== undefined) {
      validateStatus(status);
    }
    if (priority !== undefined) {
      validatePriority(priority);
    }
    if (dueDate !== undefined) {
      const validatedDueDate = validateDueDate(dueDate);
      if (validatedDueDate) {
        req.body.dueDate = validatedDueDate.toISOString();
      }
    }

    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Middleware to validate task ID parameter
 */
export const validateTaskId = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const { id } = req.params;
    validateUUID(id);
    next();
  } catch (error) {
    next(error);
  }
};
