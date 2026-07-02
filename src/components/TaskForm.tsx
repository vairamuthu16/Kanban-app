import { useState } from "react";
import { v4 as uuid } from "uuid";
import toast from "react-hot-toast";

import { useTasks } from "../context/TaskContext";

import type {
    Priority,
    Task,
} from "../types/task";

export default function TaskForm() {
    const { addTask } = useTasks();

    const [title, setTitle] = useState("");
    const [description, setDescription] =
        useState("");

    const [priority, setPriority] =
        useState<Priority>("Medium");

    const [dueDate, setDueDate] =
        useState("");

    const handleSubmit = (
        e: React.FormEvent
    ) => {
        e.preventDefault();


        if (!title.trim()) {
            toast.error("Title is required");
            return;
        }

        const newTask: Task = {
            id: uuid(),
            title,
            description,
            priority,
            dueDate,
            status: "todo",
            createdAt:
                new Date().toISOString(),
        };

        addTask(newTask);

        toast.success("Task created");

        setTitle("");
        setDescription("");
        setPriority("Medium");
        setDueDate("");

    };

    return (<form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-lg shadow mb-6"
    > <h2 className="text-xl font-semibold mb-4">
            Create Task </h2>

        <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) =>
                setTitle(e.target.value)
            }
            className="w-full border rounded p-2 mb-3"
        />

        <textarea
            rows={4}
            placeholder="Description"
            value={description}
            onChange={(e) =>
                setDescription(
                    e.target.value
                )
            }
            className="w-full border rounded p-2 mb-3"
        />

        <select
            value={priority}
            onChange={(e) =>
                setPriority(
                    e.target.value as Priority
                )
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
            value={dueDate}
            onChange={(e) =>
                setDueDate(
                    e.target.value
                )
            }
            className="w-full border rounded p-2 mb-4"
        />

        <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded"
        >
            Add Task
        </button>
    </form>


    );
}
