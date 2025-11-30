import React from "react";
import { CheckCircle, Circle, Loader, X } from "lucide-react";

interface TodoCardProps {
  isEdit?: boolean;
  title: string;
  description?: string;
  status: "todo" | "in-progress" | "completed";
  onEditClick?: () => void;
  onDeleteClick?: () => void;
  border?: string;
}

const statusColors = {
  todo: "text-gray-500",
  "in-progress": "text-yellow-500",
  completed: "text-green-500",
};

const statusIcons = {
  todo: Circle,               
  "in-progress": Loader,      
  completed: CheckCircle,     
};


const TodoCard: React.FC<TodoCardProps> = ({
  isEdit = true,
  title,
  description,
  status,
  onEditClick,
  onDeleteClick,
  border,
}) => {
  const Icon = statusIcons[status];

  return (
    <div
      className={`relative flex flex-col rounded-3xl gap-4 p-4 bg-white/40 backdrop-blur-md shadow-sm min-h-0 cursor-pointer`}
      onClick={isEdit ? onEditClick : undefined}
      style={{ border }}
    >
      {isEdit && (
        <button
          aria-label={`Delete ${title}`}
          onClick={(e) => {
            e.stopPropagation();
            onDeleteClick && onDeleteClick();
          }}
          className="absolute -top-1 -right-1 w-7 h-7 border border-[#ede8e7] flex items-center justify-center rounded-full bg-white shadow hover:bg-gray-100 cursor-pointer hover:border-gray-300 transition"
        >
          <X size={16} stroke="black" />
        </button>
      )}

      <div className="flex items-center gap-2">
        <div
          aria-label={`Status: ${status}`}
          title={status.replace("-", " ")}
          className={`flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 ${statusColors[status]} text-xl font-bold select-none`}
        >
          <Icon size={24} />
        </div>

        <h4
          className={`truncate text-base font-normal `}
          title={title}
        >
          {title}
        </h4>
      </div>

      <div className="bg-white bg-opacity-90 shadow rounded-lg p-2 h-18 flex items-start justify-center">
        <p className="text-gray-600 text-sm leading-5 text-center line-clamp-3 wrap-break-word">
          {description?.trim() || "No description provided"}
        </p>
      </div>
    </div>
  );
};


export default TodoCard;
