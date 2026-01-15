import { useState } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  clearTodos,
  removeTodo,
  toggleTodo,
} from "./features/todos/todoSlice";

function App() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos.todos);

  const handleAddTodo = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div className="box">
      <h1>Todo App</h1>

      <div>
        <input
          className="text"
          type="text"
          value={text}
          placeholder="Add a todo..."
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn"
          onClick={handleAddTodo}
        >
          Add
        </button>
      </div>

      <ul style={{ marginTop: "1rem" }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "0.5rem" }}>
            <span
              onClick={() => dispatch(toggleTodo(todo.id))}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              style={{
                marginLeft: "1rem",
                backgroundColor: "black",
                height: "30px",
                width: "50px",
              }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <button
          onClick={() => dispatch(clearTodos())}
          className="btn"
        >
          Clear All
        </button>
      )}
    </div>
  );
}

export default App;
