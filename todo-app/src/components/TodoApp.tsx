"use client";

import { useState, useCallback } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
};

type Filter = "all" | "active" | "completed";

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-2xl mx-auto px-4 py-16">
        {/* ヘッダー */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 mb-4 shadow-lg">
            <svg
              className="w-7 h-7 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            シンプルToDo
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            今日やることを整理しよう
          </p>
        </div>

        {/* 入力欄 */}
        <TodoInput onAdd={addTodo} />

        {/* フィルター & カウント */}
        {todos.length > 0 && (
          <div className="flex items-center justify-between mt-6 mb-3 px-1">
            <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-slate-100">
              {(
                [
                  { key: "all", label: "すべて" },
                  { key: "active", label: "未完了" },
                  { key: "completed", label: "完了済み" },
                ] as const
              ).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                    filter === key
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400">
              残り{" "}
              <span className="font-semibold text-indigo-600">{activeCount}</span>{" "}
              件 / 完了{" "}
              <span className="font-semibold text-emerald-500">{completedCount}</span>{" "}
              件
            </p>
          </div>
        )}

        {/* タスク一覧 */}
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          filter={filter}
          totalCount={todos.length}
        />
      </div>
    </div>
  );
}
