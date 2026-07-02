import {
  createContext,
  useContext,
   type ReactNode,
} from "react";

import useLocalStorage from "../hooks/useLocalStorage";

import type { Task } from "../types/task";

interface TaskContextType {
  tasks: Task[];

  addTask: (
    task: Task
  ) => void;

  updateTask: (
    task: Task
  ) => void;

  deleteTask: (
    id: string
  ) => void;

  moveTask: (
    taskId: string,
    status: Task["status"]
  ) => void;
}

const TaskContext =
  createContext<TaskContextType | null>(
    null
  );

export const TaskProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [tasks, setTasks] =
    useLocalStorage<Task[]>(
      "kanban_tasks",
      []
    );

  const addTask = (
    task: Task
  ) => {
    setTasks((prev) => [
      ...prev,
      task,
    ]);
  };

  const updateTask = (
    updatedTask: Task
  ) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );
  };

  const deleteTask = (
    id: string
  ) => {
    setTasks((prev) =>
      prev.filter(
        (task) => task.id !== id
      )
    );
  };

  const moveTask = (
    taskId: string,
    status: Task["status"]
  ) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status,
            }
          : task
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        moveTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context =
    useContext(TaskContext);

  if (!context) {
    throw new Error(
      "useTasks must be used inside TaskProvider"
    );
  }

  return context;
};