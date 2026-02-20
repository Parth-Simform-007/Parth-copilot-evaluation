import { Task, TaskStatus, TaskPriority } from './task.model';
import { CreateTaskDTO } from './dto/create-task.dto';
import { UpdateTaskDTO } from './dto/update-task.dto';
import { generateUUID } from '../utils/uuid';

/**
 * In-memory storage for tasks
 * Implements CRUD operations without a database
 */
class TaskStorage {
  private tasks: Task[] = [];

  /**
   * Create a new task
   * @param taskData - The task data without id and timestamps
   * @returns The created task
   */
  create(taskData: CreateTaskDTO): Task {
    const now = new Date();
    const newTask: Task = {
      id: generateUUID(),
      title: taskData.title,
      description: taskData.description || '',
      status: taskData.status || TaskStatus.PENDING,
      priority: taskData.priority || TaskPriority.MEDIUM,
      dueDate: taskData.dueDate ? new Date(taskData.dueDate) : undefined,
      createdAt: now,
      updatedAt: now
    };

    this.tasks.push(newTask);
    return newTask;
  }

  /**
   * Get all tasks
   * @returns Array of all tasks
   */
  findAll(): Task[] {
    return [...this.tasks]; // Return a copy to prevent direct manipulation
  }

  /**
   * Find a task by ID
   * @param id - The task ID
   * @returns The task if found, undefined otherwise
   */
  findById(id: string): Task | undefined {
    return this.tasks.find(task => task.id === id);
  }

  /**
   * Update a task by ID
   * @param id - The task ID
   * @param updates - The fields to update
   * @returns The updated task if found, undefined otherwise
   */
  update(id: string, updates: UpdateTaskDTO): Task | undefined {
    const taskIndex = this.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      return undefined;
    }

    // Build the updated task object
    const updatedTask: Task = {
      ...this.tasks[taskIndex],
      ...(updates.title && { title: updates.title }),
      ...(updates.description !== undefined && { description: updates.description }),
      ...(updates.status && { status: updates.status }),
      ...(updates.priority && { priority: updates.priority }),
      ...(updates.dueDate && { dueDate: new Date(updates.dueDate) }),
      updatedAt: new Date()
    };

    this.tasks[taskIndex] = updatedTask;
    return updatedTask;
  }

  /**
   * Delete a task by ID
   * @param id - The task ID
   * @returns true if deleted, false if not found
   */
  delete(id: string): boolean {
    const initialLength = this.tasks.length;
    this.tasks = this.tasks.filter(task => task.id !== id);
    return this.tasks.length < initialLength;
  }

  /**
   * Filter tasks by status
   * @param status - The task status
   * @returns Array of tasks with the specified status
   */
  filterByStatus(status: TaskStatus): Task[] {
    return this.tasks.filter(task => task.status === status);
  }

  /**
   * Filter tasks by priority
   * @param priority - The task priority
   * @returns Array of tasks with the specified priority
   */
  filterByPriority(priority: TaskPriority): Task[] {
    return this.tasks.filter(task => task.priority === priority);
  }

  /**
   * Get the total count of tasks
   * @returns The number of tasks
   */
  count(): number {
    return this.tasks.length;
  }

  /**
   * Clear all tasks (useful for testing)
   * @returns void
   */
  clear(): void {
    this.tasks = [];
  }

  /**
   * Sort tasks by priority (high -> medium -> low)
   * @param tasks - Array of tasks to sort
   * @returns Sorted array of tasks
   */
  sortByPriority(tasks: Task[]): Task[] {
    const priorityOrder: Record<TaskPriority, number> = {
      [TaskPriority.HIGH]: 1,
      [TaskPriority.MEDIUM]: 2,
      [TaskPriority.LOW]: 3
    };

    return [...tasks].sort((a, b) => {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }

  /**
   * Sort tasks by due date (earliest first)
   * @param tasks - Array of tasks to sort
   * @returns Sorted array of tasks
   */
  sortByDueDate(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => {
      // Tasks without due date go to the end
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return a.dueDate.getTime() - b.dueDate.getTime();
    });
  }

  /**
   * Get all tasks with optional sorting
   * @param sortBy - Optional sort criteria ('priority' or 'dueDate')
   * @returns Sorted or unsorted array of tasks
   */
  findAllSorted(sortBy?: 'priority' | 'dueDate'): Task[] {
    const allTasks = this.findAll();

    if (!sortBy) {
      return allTasks;
    }

    if (sortBy === 'priority') {
      return this.sortByPriority(allTasks);
    }

    if (sortBy === 'dueDate') {
      return this.sortByDueDate(allTasks);
    }

    return allTasks;
  }
}

// Export a singleton instance
export const taskStorage = new TaskStorage();
