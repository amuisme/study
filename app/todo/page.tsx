"use client";

import { useState, useEffect } from "react";

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setInput("");
  }

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id: number) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="flex min-h-screen flex-1 items-start justify-center px-6 py-16">
      <main className="w-full max-w-md">
        <h1 className="mb-1 text-3xl font-semibold">To Do</h1>
        <p className="mb-6 text-sm text-gray-500">
          {remaining}개 남음 / 총 {todos.length}개
        </p>

        {/* 입력 */}
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="할 일 입력..."
            className="h-11 flex-1 rounded-full border px-4 text-sm outline-none focus:ring-2 focus:ring-black"
          />
          <button
            onClick={addTodo}
            className="h-11 rounded-full border px-5 text-sm hover:bg-black hover:text-white transition-colors"
          >
            추가
          </button>
        </div>

        {/* 목록 */}
        {todos.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-12">
            할 일이 없습니다
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3 rounded-2xl border px-4 py-3"
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={`h-5 w-5 shrink-0 rounded-full border-2 transition-colors ${
                    todo.done ? "border-black bg-black" : "border-gray-300"
                  }`}
                />
                <span
                  className={`flex-1 text-sm ${
                    todo.done ? "text-gray-400 line-through" : ""
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
