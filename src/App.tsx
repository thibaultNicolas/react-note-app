import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgent" | "Moyen" | "Faible";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

function App() {
  const [input, setInput] = useState<string>("");
  const [priority, setPriority] = useState<Priority>("Moyen");
  const savedTodos = localStorage.getItem("todos");
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<Priority | "Tous">("Tous");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (input.trim() === "") return;
    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority,
    };
    const newTodos = [newTodo, ...todos];

    setTodos(newTodos);
    setInput("");
    setPriority("Moyen");
  }

  const deleteTodo = (id: number) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  let filteredTodos: Todo[] = [];

  if (filter === "Tous") {
    filteredTodos = todos;
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter);
  }

  const urgentCount = todos.filter((todo) => todo.priority === "Urgent").length;
  const mediumCount = todos.filter((todo) => todo.priority === "Moyen").length;
  const lowCount = todos.filter((todo) => todo.priority === "Faible").length;
  const totalCount = todos.length;

  const [selectedTodo, setSelectedTodo] = useState<Set<number>>(new Set());
  function toggleSelectedTodo(id: number) {
    const newSelectedTodo = new Set(selectedTodo);
    if (newSelectedTodo.has(id)) {
      newSelectedTodo.delete(id);
    } else {
      newSelectedTodo.add(id);
    }
    setSelectedTodo(newSelectedTodo);
  }

  function finishSelection() {
    const newTodos = todos.filter((todo) => {
      if (selectedTodo.has(todo.id)) {
        return false;
      }
      return true;
    });
    setTodos(newTodos);
    setSelectedTodo(new Set());
  }

  return (
    <div className="flex justify-center">
      <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
        <div className="flex gap-4">
          <input
            type="text"
            className="input w-full"
            placeholder="Ajouter une tâche"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <select
            className="select w-full"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
          >
            <option value="Urgent">Urgent</option>
            <option value="Moyen">Moyen</option>
            <option value="Faible">Faible</option>
          </select>
          <button className="btn btn-primary" onClick={addTodo}>
            Ajouter
          </button>
        </div>
        <div className="space-y-2 flex-1 h-fit">
          <div className="flex justify-between items-center">
            <div className="flex flex-wrap gap-4">
              <button
                className={`btn btn-soft ${
                  filter === "Tous" ? "btn-primary" : ""
                }`}
                onClick={() => setFilter("Tous")}
              >
                Tous ({totalCount})
              </button>

              <button
                className={`btn btn-soft ${
                  filter === "Urgent" ? "btn-primary" : ""
                }`}
                onClick={() => setFilter("Urgent")}
              >
                Urgent ({urgentCount})
              </button>
              <button
                className={`btn btn-soft ${
                  filter === "Moyen" ? "btn-primary" : ""
                }`}
                onClick={() => setFilter("Moyen")}
              >
                Moyen ({mediumCount})
              </button>
              <button
                className={`btn btn-soft ${
                  filter === "Faible" ? "btn-primary" : ""
                }`}
                onClick={() => setFilter("Faible")}
              >
                Faible ({lowCount})
              </button>
            </div>
            <button
              className="btn btn-primary"
              disabled={selectedTodo.size === 0}
              onClick={finishSelection}
            >
              Marquer comme terminé ({selectedTodo.size})
            </button>
          </div>

          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-primary/20">
              {filteredTodos.map((todo) => (
                <li key={todo.id}>
                  <TodoItem
                    todo={todo}
                    onDelete={deleteTodo}
                    isSelected={selectedTodo.has(todo.id)}
                    onToggleSelect={toggleSelectedTodo}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex justify-center items-center flex-col p-5">
              <div className="text-primary">
                <Construction strokeWidth={1} className="w-40 h-40" />
              </div>
              <p className="text-primary text-sm">
                Aucune tâche trouvée pour ce filtre
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
