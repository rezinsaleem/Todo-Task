import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { PaginatedTodos, Todo, TodosState } from '../../types';


const initialState: TodosState = {
  todosDisplayData: null,
  todosFormData: {
    title: '',
    description: '',
    status: 'todo',
  },
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    setTodosDisplayData(state, action: PayloadAction<PaginatedTodos>) {
      state.todosDisplayData = action.payload;
    },
    setTodosFormData(state, action: PayloadAction<Todo>) {
      state.todosFormData = action.payload;
    },
    updateTodosFormField(state, action: PayloadAction<{ field: keyof Todo; value: any }>) {
      state.todosFormData[action.payload.field] = action.payload.value;
    },
    clearTodosFormData(state) {
      state.todosFormData = { title: '', description: '', status: 'todo' };
    },
  },
});

export const { setTodosDisplayData, setTodosFormData, updateTodosFormField, clearTodosFormData } = todoSlice.actions;

export default todoSlice.reducer;
