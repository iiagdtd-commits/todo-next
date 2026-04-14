'use client';

import { useState, useRef, useEffect } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import type { Todo } from '@/types/todo';

export default function TodoItem({ todo }: { todo: Todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodoStore();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft]     = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const commitEdit = () => {
    const trimmed = draft.trim();
    if (trimmed) editTodo(todo.id, trimmed);
    else setDraft(todo.text);
    setEditing(false);
  };

  return (
    <li className="group flex items-center gap-3 px-4 py-3.5 bg-white dark:bg-zinc-800
                   rounded-xl shadow-sm hover:shadow-md transition-shadow">
      {/* Checkbox */}
      <button
        onClick={() => toggleTodo(todo.id)}
        aria-label="완료 토글"
        className={`flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center
                    transition-colors cursor-pointer
                    ${todo.completed
                      ? 'bg-indigo-500 border-indigo-500 text-white'
                      : 'border-zinc-300 dark:border-zinc-600 hover:border-indigo-400'}`}
      >
        {todo.completed && (
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Text / Edit Input */}
      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={(e) => {
            if (e.key === 'Enter')  commitEdit();
            if (e.key === 'Escape') { setDraft(todo.text); setEditing(false); }
          }}
          maxLength={200}
          className="flex-1 bg-transparent border-b-2 border-indigo-500 outline-none
                     text-sm text-zinc-800 dark:text-zinc-100 py-0.5"
        />
      ) : (
        <span
          onDoubleClick={() => setEditing(true)}
          className={`flex-1 text-sm break-all cursor-text
                      ${todo.completed
                        ? 'line-through text-zinc-400 dark:text-zinc-500'
                        : 'text-zinc-800 dark:text-zinc-100'}`}
        >
          {todo.text}
        </span>
      )}

      {/* Actions */}
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setEditing(true)}
          aria-label="편집"
          className="p-1.5 rounded-lg text-zinc-400 hover:text-indigo-500
                     hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M16.862 3.487a2.25 2.25 0 113.182 3.182L7.5 19.213l-4 1 1-4 12.362-12.726z" />
          </svg>
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          aria-label="삭제"
          className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500
                     hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1H5" />
          </svg>
        </button>
      </div>
    </li>
  );
}
