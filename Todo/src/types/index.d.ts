import type { LucideIcon } from "lucide-react";

export interface Response<T> {
  success: boolean;
  message: string;
  data: T;
}

export type NotFoundProps = {
  message?: string;
  errorCode?: number; // new string prop
};

export interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  width?: string;
  height?: string;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  onClick?: () => void;
  className?: string;
}

export interface FormSliceInterface {
  openedForm: string;
  formState: FormStateType;
  isFormLoading: boolean;
  onEditState: boolean;
}

export type FormStateType = 'Add' | 'Edit' | 'Delete';

export interface Todo {
  _id?: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'completed';
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginatedTodos {
  todos: Todo[];
  page: number;
  totalPages: number;
  total: number;
}

interface TodosState {
  todosDisplayData: TodosDisplayData | null;
  todosFormData: Todo;
}