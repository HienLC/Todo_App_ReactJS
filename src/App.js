import React, { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTodos([...todos, { text: task, completed: false }]);
    setTask("");
  };

  const deleteTask = (index) => {
    const newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
  };

  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  return (
    <div className="App">
      <h1>📋 Ứng dụng quản lý công việc</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Nhập công việc..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Thêm</button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index} className={todo.completed ? "completed" : ""}>
            <span>{todo.text}</span>
            <div>
              <button onClick={() => toggleComplete(index)}>
                {todo.completed ? "↩ Hoàn tác" : "✅ Hoàn thành"}
              </button>
              <button onClick={() => deleteTask(index)}>❌ Xóa</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
