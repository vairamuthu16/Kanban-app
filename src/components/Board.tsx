import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";

import { useState } from "react";
import toast from "react-hot-toast";

import Column from "./Column";

import { columns } from "../data/column";

import { useTasks } from "../context/TaskContext";

import type {
  Task,
  TaskStatus,
} from "../types/task";

interface BoardProps {
  search: string;
  priority: string;
  openModal: (
    task: Task
  ) => void;
}

export default function Board({
  search,
  priority,
  openModal,
}: BoardProps) {
  const {
    tasks,
    moveTask,
    deleteTask,
  } = useTasks();

  const [activeTask,
    setActiveTask] =
    useState<Task | null>(
      null
    );

  const handleDragStart = (
    event: DragStartEvent
  ) => {
    const task =
      tasks.find(
        (t) =>
          t.id ===
          String(
            event.active.id
          )
      ) || null;


    setActiveTask(task);


  };

  const handleDragEnd = (
    event: DragEndEvent
  ) => {
    const {
      active,
      over,
    } = event;


    if (!over) {
      setActiveTask(null);
      return;
    }

    moveTask(
      String(active.id),
      over.id as TaskStatus
    );

    setActiveTask(null);


  };

  const handleDeleteTask = (
    id: string
  ) => {
    deleteTask(id);

    toast.success(
      "Task deleted"
    );


  };

  const filteredTasks =
    tasks.filter((task) => {
      const matchesSearch =
        task.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        task.description
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );


      const matchesPriority =
        !priority ||
        task.priority ===
        priority;

      return (
        matchesSearch &&
        matchesPriority
      );
    });


  return (
    <DndContext
      onDragStart={
        handleDragStart
      }
      onDragEnd={
        handleDragEnd
      }
    > <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {columns.map(
          (column) => (
            <Column
              key={
                column.id
              }
              column={
                column
              }
              tasks={filteredTasks.filter(
                (task) =>
                  task.status ===
                  column.id
              )}
              onOpenTask={
                openModal
              }
              onDeleteTask={
                handleDeleteTask
              }
            />
          )
        )} </div>


      <DragOverlay>
        {activeTask && (
          <div className="bg-white rounded-xl p-4 shadow-xl w-64">
            <h3 className="font-semibold">
              {
                activeTask.title
              }
            </h3>

            <p className="text-sm text-gray-600 mt-2">
              {
                activeTask.description
              }
            </p>
          </div>
        )}
      </DragOverlay>
    </DndContext>


  );
}
