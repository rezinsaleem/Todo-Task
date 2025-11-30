import { ChevronDown, ChevronUp, Plus } from "lucide-react";
import Button from "./Button";
import { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux-custom-hook";
import { setFormState, setOpenedForm } from "../store/slices/form-slice";
import { useGetTodosQuery } from "../services/api-service/rtkApi";
import TodoCard from "./TodoCard";
import {
  setTodosDisplayData,
  setTodosFormData,
} from "../store/slices/todo-slice";
import type { Todo } from "../types";
import Shimmer from "./Shimmer";
import { useDebouncedValue } from "../hooks/search-debounce-hook/DebounceHook";

const TodoLayout = () => {
  const [searchValue, setSearchValue] = useState("");
  const [filter, setFilter] = useState("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dispatch = useAppDispatch();
  const debounced = useDebouncedValue(searchValue, 400);
  const debouncedFilter = useDebouncedValue(filter, 400);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isLoading, isFetching, isSuccess } = useGetTodosQuery({
    searchKey: debounced,
    status: debouncedFilter === "All" ? undefined : debouncedFilter,
    page,
    limit,
  });

  const { todosDisplayData, todosFormData } = useAppSelector(
    (state) => state.todo
  );
  const { formState } = useAppSelector((state) => state.form);

  useEffect(() => {
    if (isSuccess && data) {
      if (page > 1) {
        dispatch(
          setTodosDisplayData({
            ...todosDisplayData,
            todos: [...todosDisplayData.todos, ...data.todos],
          })
        );
      } else {
        dispatch(setTodosDisplayData(data));
      }
    }
  }, [isSuccess, data]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          !isFetching &&
          (data?.todos?.length ?? 0) >= limit
        ) {
          setPage((prev) => prev + 1);
        }
      },
      {
        root: scrollerRef.current,
        rootMargin: "0px",
        threshold: 1.0,
      }
    );

    if (sentinelRef.current) observer.observe(sentinelRef.current);

    return () => {
      if (sentinelRef.current) observer.unobserve(sentinelRef.current);
    };
  }, [data?.todos, isFetching]);

  useEffect(() => {
    setPage(1);
    dispatch(
      setTodosDisplayData({
        todos: [],
        page: 0,
        totalPages: 0,
        total: 0,
      })
    );
  }, [debounced, debouncedFilter, dispatch]);

  const filters = ["All", "todo", "in-progress", "completed"];

  const handleFormStateChange = (
    formName: string,
    state: "Add" | "Edit" | "Delete"
  ) => {
    if (state === "Edit" || state === "Delete") {
    }
    dispatch(setFormState(state));
    dispatch(setOpenedForm(formName));
    {
      searchValue.trim() && setSearchValue("");
    }
    {
      filter.trim() && setFilter("All");
    }
  };

  return (
    <div
      className="
        flex-1 
        m-3 
        rounded-3xl 
        backdrop-blur-md 
        bg-white/20 
        shadow-lg 
        overflow-hidden
      "
    >
      <div className="px-5 flex items-center justify-between gap-4 z-30 relative">
        <img src="/justdoit.png" alt="EcoTrack Logo" className="w-18 h-18" />

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder={"Search"}
            value={searchValue}
            className="px-4 py-2 rounded-full border border-[#ede8e7] bg-white/40 backdrop-blur-sm outline-none w-60"
            onChange={(e) => setSearchValue(e.target.value)}
          />

          {/* Custom Dropdown */}
          <div className="relative">
            <div
              className="px-4 py-2 rounded-full bg-white/30 backdrop-blur-sm cursor-pointer flex items-center justify-between w-40"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <span>{filter}</span>
              {!dropdownOpen ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronUp size={16} />
              )}
            </div>

            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-1 w-full rounded-xl bg-white/80 backdrop-blur-md shadow-lg z-50 overflow-hidden">
                {filters.map((f) => (
                  <div
                    key={f}
                    className={`px-4 py-2 cursor-pointer hover:bg-[#ede8e7] transition ${
                      f === filter ? "bg-[#ecebeb]" : ""
                    }`}
                    onClick={() => {
                      setFilter(f);
                      setDropdownOpen(false);
                    }}
                  >
                    {f === "todo"
                      ? "To Do"
                      : f === "in-progress"
                      ? "In Progress"
                      : f === "completed"
                      ? "Completed"
                      : "All"}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button
            label="Add Task"
            icon={Plus}
            variant="secondary"
            iconPosition="left"
            onClick={() => handleFormStateChange("TodoForm", "Add")}
          />
        </div>
      </div>

      {/* Second Layer */}
      <div
        className="
          flex-1
          w-full h-full
          rounded-3xl
          backdrop-blur-md 
          bg-white/20 
          p-5
          relative z-20
          overflow-auto 
        "
        ref={scrollerRef}
      >
        <div className="w-full grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-4 h-fit pb-20">
          {(isLoading || isFetching) && page === 1 ? (
            <Shimmer
              width="100%"
              height="166px"
              borderRadius="36px"
              count={12}
            />
          ) : todosDisplayData?.todos?.length ? (
            todosDisplayData.todos.map((todo: Todo) => (
              <TodoCard
                key={`${todo._id}-${todo.updatedAt}`}
                title={todo.title}
                description={todo.description}
                status={todo.status}
                isEdit={true}
                onEditClick={() => {
                  dispatch(setTodosFormData(todo));
                  handleFormStateChange("TodoForm", "Edit");
                }}
                onDeleteClick={() => {
                  dispatch(setTodosFormData(todo));
                  handleFormStateChange("TodoForm", "Delete");
                }}
                border={
                  todo._id === todosFormData?._id && formState === "Edit"
                    ? "1px solid #e08335"
                    : todo._id === todosFormData?._id && formState === "Delete"
                    ? "1px solid #a80000"
                    : "1px solid #ede8e7"
                }
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              {debounced.trim() ? "No Matches Found" : "No tasks found"}
            </p>
          )}

          {isFetching && page > 1 && (
            <Shimmer
              width="100%"
              height="166px"
              borderRadius="36px"
              count={2}
            />
          )}

          <div ref={sentinelRef} style={{ height: 1 }} />
        </div>
      </div>
    </div>
  );
};

export default TodoLayout;
