import TaskItem from './TaskItem';

const TaskList = ({ tasks, onDeleteTask }) => {
  return (
    <ul className="space-y-3 mt-6">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onDeleteTask={onDeleteTask}  />
      ))}
    </ul>
  );
};

export default TaskList;
