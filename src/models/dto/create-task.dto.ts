import { TaskStatus, TaskPriority } from '../task.model';

export interface CreateTaskDTO {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string; // ISO 8601 date string (e.g., "2026-02-25")
}
