import { useState } from "react";
import toast from "react-hot-toast";

import { useTasks } from "../context/TaskContext";

import type {
    Priority,
    Task,
    TaskStatus,
} from "../types/task";

interface Props {
    task: Task;
    onClose: () => void;
}

export default function TaskModal({
    task,
    onClose,
}: Props) {
    const {
        updateTask,
        deleteTask,
    } = useTasks();

    const [editedTask,
        setEditedTask] =
        useState<Task>(task);

    const handleSave = () => {
        if (
            !editedTask.title.trim()
        ) {
            toast.error(
                "Title is required"
            );
            return;
        }


        updateTask(
            editedTask
        );

        toast.success(
            "Task updated"
        );

        onClose();


    };

    const handleDelete = () => {
        const confirmed =
            window.confirm(
                "Delete this task?"
            );


        if (!confirmed) {
            return;
        }

        deleteTask(task.id);

        toast.success(
            "Task deleted"
        );

        onClose();


    };

    return (<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"> <div className="bg-white rounded-xl p-6 w-full max-w-xl"> <h2 className="text-2xl font-bold mb-4">
        Edit Task </h2>


        <input
            value={editedTask.title}
            onChange={(e) =>
                setEditedTask({
                    ...editedTask,
                    title:
                        e.target.value,
                })
            }
            className="w-full border rounded p-2 mb-3"
        />

        <textarea
            rows={5}
            value={
                editedTask.description
            }
            onChange={(e) =>
                setEditedTask({
                    ...editedTask,
                    description:
                        e.target.value,
                })
            }
            className="w-full border rounded p-2 mb-3"
        />

        <select
            value={
                editedTask.priority
            }
            onChange={(e) =>
                setEditedTask({
                    ...editedTask,
                    priority:
                        e.target
                            .value as Priority,
                })
            }
            className="w-full border rounded p-2 mb-3"
        >
            <option value="Low">
                Low
            </option>

            <option value="Medium">
                Medium
            </option>

            <option value="High">
                High
            </option>
        </select>

        <input
            type="date"
            value={
                editedTask.dueDate ||
                ""
            }
            onChange={(e) =>
                setEditedTask({
                    ...editedTask,
                    dueDate:
                        e.target.value,
                })
            }
            className="w-full border rounded p-2 mb-3"
        />

        <select
            value={
                editedTask.status
            }
            onChange={(e) =>
                setEditedTask({
                    ...editedTask,
                    status:
                        e.target
                            .value as TaskStatus,
                })
            }
            className="w-full border rounded p-2 mb-5"
        >
            <option value="todo">
                To Do
            </option>

            <option value="progress">
                In Progress
            </option>

            <option value="done">
                Done
            </option>
        </select>

        <div className="flex justify-between">
            <button
                onClick={
                    handleDelete
                }
                className="bg-red-600 text-white px-4 py-2 rounded"
            >
                Delete
            </button>

            <div className="space-x-2">
                <button
                    onClick={onClose}
                    className="bg-gray-400 text-white px-4 py-2 rounded"
                >
                    Cancel
                </button>

                <button
                    onClick={
                        handleSave
                    }
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    Save
                </button>
            </div>
        </div>
    </div>
    </div>
    );
}
