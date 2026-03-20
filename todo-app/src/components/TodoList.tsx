import type { Todo } from "./TodoApp";
import TodoItem from "./TodoItem";

type Props = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  filter: string;
  totalCount: number;
};

export default function TodoList({
  todos,
  onToggle,
  onDelete,
  filter,
  totalCount,
}: Props) {
  if (totalCount === 0) {
    return (
      <div className="mt-8 text-center py-16">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-slate-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <p className="text-slate-400 text-sm">タスクがありません</p>
        <p className="text-slate-300 text-xs mt-1">上の入力欄からタスクを追加しよう</p>
      </div>
    );
  }

  if (todos.length === 0) {
    const message =
      filter === "active"
        ? "未完了のタスクはありません"
        : "完了済みのタスクはありません";
    return (
      <div className="mt-6 text-center py-10">
        <p className="text-slate-400 text-sm">{message}</p>
      </div>
    );
  }

  return (
    <ul className="mt-2 space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
