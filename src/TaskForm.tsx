import { useState } from 'react';

interface TaskFromProps {
  onAddTask: (text: string) => void;
}

const TaskForm = ({ onAddTask }: TaskFromProps) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (inputText.trim()) {
      onAddTask(inputText);
      setInputText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Enter a new idea..."
        className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-200"
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transition duration-200 ease-in-out transform hover:scale-105 active:scale-95"
      >
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;
