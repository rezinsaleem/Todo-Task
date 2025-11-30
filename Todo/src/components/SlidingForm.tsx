import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux-custom-hook";
import { setFormState, setOpenedForm } from "../store/slices/form-slice";
import {
  clearTodosFormData,
  setTodosDisplayData,
  updateTodosFormField,
} from "../store/slices/todo-slice";
import {
  useCreateTodoMutation,
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} from "../services/api-service/rtkApi";
import { toast } from "react-toastify";
import type { Todo } from "../types";

interface SlidingFormProps {
  isOpen: boolean;
}

const SlidingForm: React.FC<SlidingFormProps> = ({ isOpen }) => {
  const dispatch = useAppDispatch();
  const [addTaskApi] = useCreateTodoMutation();
  const [editTaskApi] = useUpdateTodoMutation();
  const [deleteTaskApi] = useDeleteTodoMutation();
  const { todosFormData, todosDisplayData } = useAppSelector(
    (state) => state.todo
  );

  const onClose = () => {
    dispatch(setOpenedForm(""));
    setTimeout(() => {
      dispatch(clearTodosFormData());
      dispatch(setFormState("Add"));
    }, 400);
  };

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    dispatch(updateTodosFormField({ field: name as any, value }));
  };

  const { formState } = useAppSelector((state) => state.form);
  const isReadOnly = formState === "Delete";

  const submit = async () => {
    try {
      if(todosFormData.title.trim() === '' && formState !== 'Delete') {
        toast.error("Title cannot be empty.");
        return;
      }
      if (formState === "Add") {
        console.log(todosFormData, "form data");
        const response = await addTaskApi(todosFormData).unwrap();
        if (todosDisplayData) {
          const updatedTodos = [response, ...todosDisplayData.todos];
          dispatch(
            setTodosDisplayData({
              ...todosDisplayData,
              total: todosDisplayData.total + 1,
              todos: updatedTodos,
            })
          );
        } else {
          dispatch(
            setTodosDisplayData({
              page: 1,
              totalPages: 1,
              total: 1,
              todos: [response],
            })
          );
        }
        toast.success("Task added successfully!");
      } else if (formState === "Edit") {
        if (!todosFormData._id) {
          toast.error("Task ID is missing for update.");
          return;
        }
        const response = await editTaskApi({
          id: todosFormData._id,
          body: todosFormData,
        }).unwrap();
        if (todosDisplayData) {
          const updatedTodos = todosDisplayData.todos.map((todo: Todo) =>
            todo._id === response._id ? response : todo
          );
          dispatch(
            setTodosDisplayData({
              ...todosDisplayData,
              todos: updatedTodos,
            })
          );
        }
        toast.success("Task updated successfully!");
      } else if (formState === "Delete") {
        if (!todosFormData._id) {
          toast.error("Task ID is missing for delete.");
          return;
        }
        await deleteTaskApi(todosFormData._id).unwrap();
        if (todosDisplayData) {
          const filteredTodos = todosDisplayData.todos.filter(
            (todo: Todo) => todo._id !== todosFormData._id
          );
          dispatch(
            setTodosDisplayData({
              ...todosDisplayData,
              total: todosDisplayData.total - 1,
              todos: filteredTodos,
            })
          );
        }
        toast.success("Task deleted successfully!");
      }
      onClose();
    } catch (error: any) {
      const errMsg =
        error?.data?.message ||
        error?.error ||
        "An unexpected error occurred. Please try again.";
      toast.error(errMsg);
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/10 z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sliding Form Container */}
      <div
        className={`
          fixed top-4 bottom-4 right-3
          w-[500px] max-w-full
          bg-white/95 backdrop-blur-[120px]
          rounded-3xl shadow-[2px_4px_30px_rgba(0,0,0,0.4)]
          transform transition-transform duration-400 ease-in-out
          z-50
          ${isOpen ? "translate-x-0" : "translate-x-[110%]"}
          flex flex-col
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-3 border-b border-white/30 relative">
          <div className="flex flex-col">
           <h4
  className={`
    text-sm font-normal 
    ${
      formState === "Edit"
        ? "text-[#e08335]"
        : formState === "Delete"
        ? "text-[#a80000]"
        : "text-black/60"
    }
  `}
>
  {formState}
</h4>

<h3
  className={`
    text-2xl font-medium
    ${
      formState === "Edit"
        ? "text-[#e08335]"
        : formState === "Delete"
        ? "text-[#a80000]"
        : "text-black/80"
    }
  `}
>
  Task Details
</h3>

          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex flex-col gap-4">
            <input
              type="text"
              name="title"
              placeholder="Enter task title"
              className="px-4 py-3 border border-black/20 rounded-xl bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-[#762618] transition"
              value={todosFormData.title}
              onChange={onChangeHandler}
              readOnly={isReadOnly}
            />
          </div>

          {/* Status Radio Group */}
          <div className="flex flex-col gap-4">
            <div className="flex gap-6 ml-2">
              {["todo", "in-progress", "completed"].map((st) => (
                <label
                  key={st}
                  className="flex items-center gap-2 cursor-pointer select-none"
                >
                  <input
                    type="radio"
                    name="status"
                    value={st}
                    checked={todosFormData.status === st}
                    onChange={onChangeHandler}
                    className="accent-[#762618] w-5 h-5"
                    disabled={isReadOnly}
                  />
                  <span className="capitalize text-black/80 select-none">
                    {st === "todo"
                      ? "To Do"
                      : st === "in-progress"
                      ? "In Progress"
                      : "Completed"}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <textarea
              name="description"
              placeholder="Enter description"
              rows={3}
              value={todosFormData.description}
              onChange={onChangeHandler}
              className="px-4 py-3 border border-black/20 rounded-xl bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-[#762618] resize-none transition"
              readOnly={isReadOnly}
            />
          </div>
        </div>

        <div className="p-6 border-t  border-white/30 flex justify-center gap-4 bg-white/70 backdrop-blur-xl rounded-b-3xl">
          <button
            className="px-6 py-2 min-w-30 rounded-full border border-black/40 text-black/70 hover:bg-black/5 transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-6 py-2 min-w-30 rounded-full bg-linear-to-r from-[#762618] to-[#46170f] text-white hover:opacity-90 transition"
            onClick={submit}
          >
            {formState === "Add"
              ? "Add"
              : formState === "Edit"
              ? "Update"
              : "Delete"}
          </button>
        </div>
      </div>
    </>
  );
};

export default SlidingForm;
