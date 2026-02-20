import { TaskStatus, TaskPriority } from '../task.model';

export interface UpdateTaskDTO {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string; // ISO 8601 date string (e.g., "2026-02-25")
}
