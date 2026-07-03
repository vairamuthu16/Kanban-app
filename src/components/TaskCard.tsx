import { useDraggable } from "@dnd-kit/core";

import type { Task } from "../types/task";

interface TaskCardProps {
    task: Task;
    onOpen: (task: Task) => void;
    onDelete: (id: string) => void;
}

export default function TaskCard({
    task,
    onOpen,
    onDelete,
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
        Medium:
            "bg-yellow-100 text-yellow-700",
        High: "bg-red-100 text-red-700",
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`         bg-white
        rounded-xl
        p-4
        shadow
        border
        mb-3
        hover:shadow-lg
        transition-all
        ${isDragging
                    ? "opacity-50"
                    : ""
                }
      `}
        > <div className="flex justify-between items-start mb-2">
                <h3
                    className="font-semibold cursor-pointer"
                    onClick={() =>
                        onOpen(task)
                    }
                >
                    {task.title} </h3>


                <div
                    {...listeners}
                    {...attributes}
                    className="cursor-grab text-gray-500 font-bold px-2"
                >
                    ⋮⋮
                </div>
            </div>

            <span
                className={`px-2 py-1 rounded text-xs font-medium ${priorityColors[task.priority]}`}
            >
                {task.priority}
            </span>

            <p className="text-sm text-gray-600 mt-3">
                {task.description}
            </p>

            {task.dueDate && (
                <p className="text-xs text-gray-500 mt-3">
                    Due:{" "}
                    {new Date(
                        task.dueDate
                    ).toLocaleDateString()}
                </p>
            )}

            <div className="flex gap-2 mt-4">
                <button
                    type="button"
                    onClick={() =>
                        onOpen(task)
                    }
                    className="bg-blue-600 text-white px-3 py-1 rounded text-sm"
                >
                    Edit
                </button>

                <button
                    type="button"
                    onClick={() => {
                        const confirmed =
                            window.confirm(
                                "Delete this task?"
                            );

                        if (
                            confirmed
                        ) {
                            onDelete(
                                task.id
                            );
                        }
                    }}
                    className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                >
                    Delete
                </button>
            </div>
        </div>


    );
}
