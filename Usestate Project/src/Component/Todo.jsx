import "../App.css";
import { useState } from "react";

function Todo({ darkMode }) {
  const [task, setTask] = useState("");
  const [todos, settodos] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    settodos([...todos, task]);
    setTask("");
  };

  const deleteTask = (indexToDelete) => {
    settodos(todos.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div
      className={`flex flex-col items-center justify-center h-screen transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-r from-blue-300 to-purple-400"
      }`}
    >
      <div
        className={`p-5 rounded-lg shadow-lg mt-4 text-center ${
          darkMode ? "bg-gray-800" : "bg-gradient-to-t from-blue-400 to-white"
        }`}
      >
        <h1
          className={`text-4xl mb-3 font-bold ${
            darkMode
              ? "text-white"
              : "bg-clip-text text-transparent bg-gradient-to-t from-purple-800 to-blue-500"
          }`}
        >
          Todo App
        </h1>

        <div className="p-4 flex gap-4">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="border border-gray-300 rounded-md py-2 px-4 text-black focus:outline-none focus:ring-2 ring-blue-500"
            placeholder="Add a new task"
          />

          <button
            onClick={addTask}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Add
          </button>
        </div>

        <ul className="mt-4">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex items-center justify-between font-semibold py-2 border-b"
            >
              <span>{todo}</span>

              <button
                onClick={() => deleteTask(index)}
                className="text-red-500 hover:bg-red-200 py-1 px-2 rounded cursor-pointer"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
