
import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  todos: []
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.todos.push(action.payload);
      },
      prepare(text) {
        return {
          payload: {
            id: nanoid(),
            text,
            completed: false
          }
        };
      }
    },
    toggleTodo(state, action) {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    removeTodo(state, action) {
      state.todos = state.todos.filter(t => t.id !== action.payload);
    },
    clearTodos(state) {
      state.todos = [];
    }
  }
});

export const {
  addTodo,
  toggleTodo,
  removeTodo,
  clearTodos
} = todoSlice.actions;

export default todoSlice.reducer
