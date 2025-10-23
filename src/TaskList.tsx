import TaskItem from './TaskItem';
import { Task } from './types';

interface TaskListProps {
  tasks: Task[];
  onDeleteTask: (id: number) => void;
}

const TaskList = ({ tasks, onDeleteTask }:TaskListProps) => {
  return (
    <ul className="space-y-3 mt-6">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onDeleteTask={onDeleteTask}  />
      ))}
    </ul>
  );
};

export default TaskList;
