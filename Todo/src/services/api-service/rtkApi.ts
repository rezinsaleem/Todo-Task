import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from './baseQuery';
import type { PaginatedTodos, Todo } from '../../types';

const baseUrl = import.meta.env.VITE_API_BASE_URL ||'http://localhost:5000/api/';

export const rtkApi = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery({ baseUrl }),
  tagTypes: ['Todo'],
  endpoints: (builder) => ({
getTodos: builder.query<PaginatedTodos, { page?: number; limit?: number; status?: string; searchKey?: string }>({
  query: ({ page = 1, limit = 10, status, searchKey = '' }) => {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    if (status) params.append('status', status);
    if (searchKey) params.append('searchKey', searchKey);
    return {
      url: `todos?${params.toString()}`,
      method: 'GET',
    };
  },
  keepUnusedDataFor: 0,
}),

   createTodo: builder.mutation<Todo, Partial<Omit<Todo, '_id' | 'createdAt' | 'updatedAt'>>>({
     query: (body) => ({
        url: 'todos',
        method: 'POST',
        body,
      }),
    }),
    updateTodo: builder.mutation<Todo, { id: string; body: Partial<Todo> }>({
      query: ({ id, body }) => ({
        url: `todos/${id}`,
        method: 'PUT',
        body,
      }),
    }),
    deleteTodo: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `todos/${id}`,
        method: 'DELETE',
      }),
    }),

  }),
});

export const {
  useGetTodosQuery,
  useCreateTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = rtkApi;
