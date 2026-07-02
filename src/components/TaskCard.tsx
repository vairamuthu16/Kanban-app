import { useDraggable } from "@dnd-kit/core";

import type { Task } from "../types/task";

interface TaskCardProps {
    task: Task;
    onOpen: (task: Task) => void;
}

export default function TaskCard({
    task,
    onOpen,
}: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        isDragging,
    } = useDraggable({
        id: task.id,
    });

    const style = transform
        ? {
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        }
        : undefined;

    const priorityColors = {
        Low: "bg-green-100 text-green-700",
        Medium: "bg-yellow-100 text-yellow-700",
        High: "bg-red-100 text-red-700",
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            onClick={() => onOpen(task)}
            className={`         bg-white
        rounded-lg
        p-4
        shadow
        mb-3
        cursor-grab
        hover:shadow-lg
        transition-all
        text-left
        w-full
        ${isDragging ? "opacity-50" : ""}
      `}
        > <div className="flex justify-between items-start"> <h3 className="font-semibold text-lg">
            {task.title} </h3>

                ```
                <span
                    className={`px-2 py-1 rounded text-xs font-medium ${priorityColors[task.priority]
                        }`}
                >
                    {task.priority}
                </span>
            </div>

            <p className="text-gray-600 text-sm mt-2">
                {task.description}
            </p>

            {task.dueDate && (
                <div className="mt-3 text-xs text-gray-500">
                    Due:{" "}
                    {new Date(
                        task.dueDate
                    ).toLocaleDateString()}
                </div>
            )}
        </div>


    );
}
