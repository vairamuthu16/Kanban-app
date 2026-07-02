import { useDroppable } from "@dnd-kit/core";

import TaskCard from "./TaskCard";

import type { Task } from "../types/task";
import type { Column as ColumnType } from "../data/column";

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onOpenTask: (task: Task) => void;
}

export default function Column({
  column,
  tasks,
  onOpenTask,
}: ColumnProps) {
  const { setNodeRef, isOver } =
    useDroppable({
      id: column.id,
    });

  return (
    <div
      ref={setNodeRef}
      className={`         rounded-lg
        p-4
        min-h-[500px]
        transition-colors
        ${isOver
          ? "bg-blue-100"
          : "bg-slate-200"
        }
      `}
    > <div className="flex justify-between items-center mb-4"> <h2 className="font-bold text-xl">
      {column.title} </h2>

        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>

      {tasks.length === 0 && (
        <div className="flex justify-center items-center h-32 text-gray-500 text-sm">
          No tasks here
        </div>
      )}

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onOpen={onOpenTask}
        />
      ))}
    </div>


  );
}
