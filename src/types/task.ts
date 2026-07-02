export type TaskStatus =
  | "todo"
  | "progress"
  | "done";

export type Priority =
  | "Low"
  | "Medium"
  | "High";

export interface Task {
  id: string;

  title: string;

  description: string;

  status: TaskStatus;

  priority: Priority;

  createdAt: string;

  dueDate?: string;
}