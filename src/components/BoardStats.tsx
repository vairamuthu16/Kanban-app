import { useTasks } from "../context/TaskContext";

export default function BoardStats() {
  const { tasks } = useTasks();

  const completed =
    tasks.filter(
      (task) =>
        task.status === "done"
    ).length;

  const pending =
    tasks.filter(
      (task) =>
        task.status !== "done"
    ).length;

  return (
    <div className="grid md:grid-cols-2 gap-4 mb-6">
      <div className="bg-green-500 text-white p-4 rounded-lg">
        Completed: {completed}
      </div>

      <div className="bg-yellow-500 text-white p-4 rounded-lg">
        Pending: {pending}
      </div>
    </div>
  );
}