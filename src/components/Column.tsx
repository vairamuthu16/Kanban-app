import { useDroppable } from "@dnd-kit/core";

import TaskCard from "./TaskCard";

import type { Task } from "../types/task";
import type { Column as ColumnType } from "../data/column";

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onOpenTask: (
    task: Task
  ) => void;
  onDeleteTask: (
    id: string
  ) => void;
}

export default function Column({
  column,
  tasks,
  onOpenTask,
  onDeleteTask,
}: ColumnProps) {
  const {
    setNodeRef,
    isOver,
  } = useDroppable({
    id: column.id,
  });

  const borderColors = {
    todo: "border-red-500",
    progress:
      "border-yellow-500",
    done: "border-green-500",
  };

  return (
    <div
      ref={setNodeRef}
      className={`         rounded-xl
        p-4
        min-h-[500px]
        bg-slate-100
        border-t-4
        ${borderColors[
        column.id
        ]
        }
        ${isOver
          ? "bg-blue-100"
          : ""
        }
      `}
    > <div className="flex justify-between items-center mb-4"> <h2 className="font-bold text-xl">
      {column.title} </h2>


        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>

      {tasks.length === 0 && (
        <div className="text-center py-10">
          <p className="text-5xl">
            📋
          </p>

          <p className="text-gray-500 mt-2">
            No tasks in this
            column
          </p>
        </div>
      )}

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onOpen={
            onOpenTask
          }
          onDelete={
            onDeleteTask
          }
        />
      ))}
    </div>


  );
}
