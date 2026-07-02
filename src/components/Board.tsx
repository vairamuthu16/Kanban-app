import {
  DndContext,
  DragOverlay,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";

import { useState } from "react";

import Column from "./Column";

import { columns } from "../data/column";

import { useTasks } from "../context/TaskContext";

import type {
  Task,
  TaskStatus,
} from "../types/task";

interface BoardProps {
  openModal: (
    task: Task
  ) => void;

  search: string;

  priority: string;
}

export default function Board({
  openModal,
  search,
  priority,
}: BoardProps) {
  const {
    tasks,
    moveTask,
  } = useTasks();

  const [activeTask,
    setActiveTask] =
    useState<Task | null>(
      null
    );

  const handleDragStart = (
    event: DragStartEvent
  ) => {
    const draggedTask =
      tasks.find(
        (task) =>
          task.id ===
          String(
            event.active.id
          )
      );

    if (draggedTask) {
      setActiveTask(
        draggedTask
      );
    }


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
            />
          )
        )} </div>


      <DragOverlay>
        {activeTask ? (
          <div className="bg-white p-4 rounded-lg shadow-xl w-64">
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
        ) : null}
      </DragOverlay>
    </DndContext>


  );
}
