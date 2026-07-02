import type { TaskStatus } from "../types/task";

export interface Column {
  id: TaskStatus;

  title: string;
}

export const columns: Column[] = [
  {
    id: "todo",
    title: "To Do",
  },

  {
    id: "progress",
    title: "In Progress",
  },

  {
    id: "done",
    title: "Done",
  },
];