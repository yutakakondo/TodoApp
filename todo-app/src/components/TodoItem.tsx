"use client";

import { useState } from "react";
import type { Todo } from "./TodoApp";

type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(todo.id), 200);
  };

  return (
    <li
      className={`group flex items-center gap-3 bg-white rounded-2xl px-4 py-3.5 shadow-sm border transition-all duration-200 ${
        isDeleting
          ? "opacity-0 scale-95"
          : "opacity-100 scale-100 border-slate-100 hover:border-indigo-100 hover:shadow-md"
      }`}
    >
      {/* チェックボックス */}
      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? "未完了に戻す" : "完了にする"}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
          todo.completed
            ? "bg-emerald-500 border-emerald-500"
            : "border-slate-300 hover:border-indigo-400"
        }`}
      >
        {todo.completed && (
          <svg
            className="w-3.5 h-3.5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* タスクテキスト */}
      <span
        className={`flex-1 text-sm leading-relaxed transition-all duration-200 ${
          todo.completed
            ? "line-through text-slate-300"
            : "text-slate-700"
        }`}
      >
        {todo.text}
      </span>

      {/* 削除ボタン */}
      <button
        onClick={handleDelete}
        aria-label="削除"
        className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-slate-300 hover:text-red-400 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all duration-200"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </li>
  );
}
