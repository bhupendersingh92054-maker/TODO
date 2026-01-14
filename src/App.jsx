import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTodo, clearTodos, removeTodo, toggleTodo } from './features/todos/todoSlice';

function App() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();
  const todos = useSelector(state => state.todos.todos);

  const handleAddTodo = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText('');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '500px', margin: '0 auto', border:'5px solid black', borderRadius:'20px'}}>
      <h1>Todo App</h1>

      <div style={{ display: 'flex', gap: '0.5rem',height:'40px'}}>
        <input
          type="text"
          value={text}
          placeholder="Add a todo..."
          onChange={e => setText(e.target.value)}
        />
        <button onClick={handleAddTodo} style={{width:'80px', backgroundColor:'black', color:'white', borderRadius:'10px'}}>Add</button>
      </div>

      <ul style={{ marginTop: '1rem' }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ marginBottom: '0.5rem' }}>
            <span
              onClick={() => dispatch(toggleTodo(todo.id))}
              style={{
                cursor: 'pointer',
                textDecoration: todo.completed ? 'line-through' : 'none'
              }}
            >
              {todo.text}
            </span>
            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              style={{ marginLeft: '1rem',backgroundColor:'black',height:'30px',width:'50px' }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      {todos.length > 0 && (
        <button onClick={() => dispatch(clearTodos())}style={{height:'40px',width:'80px', backgroundColor:'black', color:'white', borderRadius:'10px'}}>
          Clear All
        </button>
      )}
    </div>
  );
}

export default App;
