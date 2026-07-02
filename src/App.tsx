import {  useState } from "react";
import { Toaster } from "react-hot-toast";

import TaskForm from "./components/TaskForm";
import Board from "./components/Board";
import TaskModal from "./components/TaskModal";
import SearchBar from "./components/SearchBar";
import PriorityFilter from "./components/PriorityFilter";

import BoardStats from "./components/BoardStats";

import type { Task } from "./types/task";

export default function App() {
  const [selectedTask, setSelectedTask] =
    useState<Task | null>(null);

  const [search, setSearch] =
    useState("");

  const [priority, setPriority] =
    useState("");


  useState(
    localStorage.getItem(
      "theme"
    ) === "dark"
  );

  // useEffect(() => {
  //   localStorage.setItem(
  //     "theme",
  //     darkMode
  //       ? "dark"
  //       : "light"
  //   );
  // }, [darkMode]);

  return (
    <> <Toaster position="top-right" />
      <div
        className={`min-h-screen p-6 ${"bg-slate-100"
          }`}
      >
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">
            Kanban Board
          </h1>
        </div>

        <TaskForm />

        <BoardStats />

        <div className="flex flex-col md:flex-row gap-3 mb-5">
          <SearchBar
            value={search}
            onChange={setSearch}
          />

          <PriorityFilter
            value={priority}
            onChange={
              setPriority
            }
          />
        </div>

        <Board
          openModal={
            setSelectedTask
          }
          search={search}
          priority={priority}
        />

        {selectedTask && (
          <TaskModal
            task={selectedTask}
            onClose={() =>
              setSelectedTask(
                null
              )
            }
          />
        )}
      </div>
    </>


  );
}
