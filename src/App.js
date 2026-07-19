import { useRef, useState, useEffect } from "react";
import { FaTrash, FaPlus } from "react-icons/fa";
import "./App.css";

function App() {
  const [todos, setTodo] = useState(() => {
  const savedTodos = localStorage.getItem("todos");

  if (savedTodos) {
    return JSON.parse(savedTodos);
  }

  return [];
});
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);
  const inputRef = useRef();

  const handelAddtodo = () => {
    const text = inputRef.current.value.trim();

    if (text === "") return;

    const newitem = {
      text,
      completed: false,
      date: new Date().toLocaleDateString(),
    };

    setTodo([...todos, newitem]);
    inputRef.current.value = "";
  };

  const handelItemDone = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodo(newTodos);
  };

  const handelDeleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodo(newTodos);
  };

  return (
    <div className="App">
      <div className="header">
        <h1>CodeBySomaya Planner</h1>
        <p>{todos.length} Tasks</p>
      </div>

      <div className="add-task">
        <input
          ref={inputRef}
          placeholder="Add a new task..."
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handelAddtodo();
            }
          }}
        />

        <button onClick={handelAddtodo}>
          <FaPlus />
        </button>
      </div>

      <ul className="task-list">
        {todos.map(({ text, completed, date }, index) => (
          <li key={index} className="task-card">
            <div className="task-info">
              <span
                className={completed ? "done" : ""}
                onClick={() => handelItemDone(index)}
              >
                {text}
              </span>

              <small>{date}</small>
            </div>

            <button
              className="delete-btn"
              onClick={() => handelDeleteTodo(index)}
            >
              <FaTrash />
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="empty">No tasks yet </p>
      )}
    </div>
  );
}

export default App;