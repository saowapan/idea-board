import { Task } from "./types";

interface TaskItemProps{
  task: Task;
  onDeleteTask: (id:number) => void;
}

const TaskItem = ({ task, onDeleteTask }:TaskItemProps) => {
  return (
    <li className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 p-4 rounded-lg shadow-sm transition duration-200 border border-gray-200">
      <span className="text-gray-800 font-medium">{task.text}</span>
      <button onClick={() => onDeleteTask(task.id)} className="bg-red-500 hover:bg-red-600 text-white font-medium py-1 px-4 rounded-lg shadow-sm hover:shadow-md transition duration-200 ease-in-out transform hover:scale-105 active:scale-95">
        Delete
      </button>
    </li>
  );
};

export default TaskItem;
