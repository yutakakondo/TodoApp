"use client";

import { useState, type KeyboardEvent } from "react";

type Props = {
  onAdd: (text: string) => void;
};

export default function TodoInput({ onAdd }: Props) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      handleAdd();
    }
  };

  return (
    <div className="flex gap-2 bg-white rounded-2xl shadow-md border border-slate-100 p-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="タスクを入力... (Enterで追加)"
        className="flex-1 px-3 py-2.5 text-slate-700 placeholder-slate-300 bg-transparent outline-none text-sm"
        maxLength={200}
      />
      <button
        onClick={handleAdd}
        disabled={!value.trim()}
        className="flex items-center gap-1.5 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:cursor-not-allowed text-white disabled:text-slate-400 text-sm font-medium rounded-xl transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        追加
      </button>
    </div>
  );
}
