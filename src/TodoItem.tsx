import { TrashIcon } from "lucide-react";

type Priority = "Urgent" | "Moyen" | "Faible";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};
type Props = {
  todo: Todo;
  onDelete: (id: number) => void;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
};
const TodoItem = ({ todo, onDelete, isSelected, onToggleSelect }: Props) => {
  return (
    <li className="p-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            className="checkbox checkbox-primary checkbox-sm"
            checked={isSelected}
            onChange={() => onToggleSelect(todo.id)}
          />
          <span className="text-md font-bold">
            <span>{todo.text}</span>
            <span
              className={`badge badge-sm badge-soft ml-3 ${
                todo.priority === "Urgent"
                  ? "badge-error"
                  : todo.priority === "Moyen"
                  ? "badge-warning"
                  : "badge-success"
              }`}
            >
              {todo.priority}
            </span>
          </span>
        </div>
        <button
          className="btn btn-error btn-soft btn-sm"
          onClick={() => onDelete(todo.id)}
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
