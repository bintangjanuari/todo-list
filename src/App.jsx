import React from "react";

export default function TodoApp() {
  const [task, setTask] = React.useState("");
  const [todos, setTodos] = React.useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  React.useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTodos([newTask, ...todos]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-4 sm:p-6 overflow-hidden">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 text-center">
          To-Do List
        </h1>

        {/* Input */}
        <div className="flex flex-col sm:flex-row gap-2 mb-6">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add new task..."
            className="w-full flex-1 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-gray-400 text-sm sm:text-base"
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask();
            }}
          />

          <button
            onClick={addTask}
            className="w-full sm:w-auto px-5 py-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-colors text-sm sm:text-base"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <div className="flex flex-col gap-3">
          {todos.length === 0 ? (
            <div className="text-center text-gray-400 py-10 text-sm sm:text-base">
              No tasks yet
            </div>
          ) : (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-2xl border border-gray-200"
              >
                {/* Left Section */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className="w-5 h-5 shrink-0"
                  />

                  <p
                    className={`text-sm sm:text-base break-words ${
                      todo.completed
                        ? "line-through text-gray-400"
                        : "text-gray-700"
                    }`}
                  >
                    {todo.text}
                  </p>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => deleteTask(todo.id)}
                  className="w-full sm:w-auto px-3 py-2 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}