"use client";

import { useEffect, useState } from "react";
import { Trash2, Edit, CheckSquare, Square } from "lucide-react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    setTodos(await res.json());
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/todos");
        const data = await res.json();
        setTodos(data);
      } catch (error) {
        console.error("Failed to fetch todos:", error);
      }
    })();
  }, []);

  const addTodo = async () => {
    if (!text.trim()) return;
    await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    setText("");
    fetchTodos();
  };

  const toggleTodo = async (id: number, completed: boolean) => {
    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id: number) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  const editTodo = async (id: number, newText: string) => {
    if (!newText.trim()) return;
    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newText }),
    });
    setEditingId(null);
    fetchTodos();
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-center">My To-Do List</h1>

      <div className="flex gap-2 mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") addTodo(); }}
          placeholder="Add a new task..."
          className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={addTodo}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {todos.map((t) => (
          <li
            key={t.id}
            className="flex items-center justify-between p-2 border rounded-md hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-2 flex-1">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => toggleTodo(t.id, t.completed)}
              >
                {t.completed ? <CheckSquare size={20} color="#3b82f6" /> : <Square size={20} />}
              </div>

              {editingId === t.id ? (
                <input
                  className="border p-1 rounded-md flex-1"
                  value={editingText}
                  autoFocus
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={async (e) => {
                    if (e.key === "Enter") await editTodo(t.id, editingText);
                    if (e.key === "Escape") setEditingId(null);
                  }}
                  onBlur={() => setEditingId(null)}
                />
              ) : (
                <span
                  className={`select-none flex-1 ${t.completed ? "line-through text-gray-400" : ""}`}
                >
                  {t.text}
                </span>
              )}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => deleteTodo(t.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>
              <button
                onClick={() => {
                  setEditingId(t.id);
                  setEditingText(t.text);
                }}
                className="text-blue-500 hover:text-blue-700"
              >
                <Edit size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
