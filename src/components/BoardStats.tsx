import { useTasks } from "../context/TaskContext";

export default function BoardStats() {
  const { tasks } =
    useTasks();

  const total =
    tasks.length;

  const todo =
    tasks.filter(
      (task) =>
        task.status ===
        "todo"
    ).length;

  const progress =
    tasks.filter(
      (task) =>
        task.status ===
        "progress"
    ).length;

  const done =
    tasks.filter(
      (task) =>
        task.status ===
        "done"
    ).length;

  return (<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"> <div className="bg-blue-600 text-white rounded-xl p-4"> <p>Total Tasks</p> <p className="text-2xl font-bold">
    {total} </p> </div>


    <div className="bg-red-500 text-white rounded-xl p-4">
      <p>To Do</p>
      <p className="text-2xl font-bold">
        {todo}
      </p>
    </div>

    <div className="bg-yellow-500 text-white rounded-xl p-4">
      <p>In Progress</p>
      <p className="text-2xl font-bold">
        {progress}
      </p>
    </div>

    <div className="bg-green-500 text-white rounded-xl p-4">
      <p>Done</p>
      <p className="text-2xl font-bold">
        {done}
      </p>
    </div>
  </div>


  );
}
