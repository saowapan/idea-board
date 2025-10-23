import { useState } from 'react'
import './App.css'
import TaskForm from './TaskForm'
import TaskList from './TaskList'
import { Task } from './types'

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build a task app' },
    { id: 3, text: 'Master useState' }
  ]);

  const addTask = (taskText: string) => {
    const newTask:Task = {
      id: Date.now(),
      text: taskText
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (idToDelete:number) => {
    setTasks(tasks.filter(task => task.id !== idToDelete));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Idea Board</h1>
        <TaskForm onAddTask={addTask} />
        <TaskList tasks={tasks} onDeleteTask={deleteTask} />
      </div>
    </div>
  )
}

export default App
