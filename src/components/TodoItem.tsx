'use client';

import { useState, useRef, useEffect } from 'react';
import { useTodoStore } from '@/store/useTodoStore';
import type { Todo } from '@/types/todo';

function DueDateBadge({ dueDate, completed }: { dueDate: string; completed: boolean }) {
  const today   = new Date().toISOString().split('T')[0];
  const overdue = !completed && dueDate < today;
  const dueToday = !completed && dueDate === today;

  const label = new Date(dueDate + 'T00:00:00').toLocaleDateString('ko-KR', {
    month: 'short',
    day:   'numeric',
  });

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium
                  ${completed
                    ? 'bg-zinc-100 text-zinc-400 dark:bg-zinc-700 dark:text-zinc-500'
                    : overdue
                      ? 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400'
                      : dueToday
                        ? 'bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400'
                        : 'bg-indigo-50 text-indigo-500 dark:bg-indigo-950 dark:text-indigo-400'
                  }`}
    >
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round"
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      {overdue ? `지남 ${label}` : dueToday ? `오늘 ${label}` : label}
    </span>
  );
}

export default function TodoItem({ todo }: { todo: Todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useTodoStore();
  const [editing,  setEditing]  = useState(false);
  const [draft,    setDraft]    = useState(todo.text);
  const [dateDraft, setDateDraft] = useState(todo.dueDate ?? '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const commitEdit = () => {
    const trimmed = draft.trim();
    if (trimmed) editTodo(todo.id, trimmed, dateDraft || undefined);
    else { setDraft(todo.text); setDateDraft(todo.dueDate ?? ''); }
    setEditing(false);
  };

  return (
    <li className="group flex items-start gap-3 px-4 py-3.5 bg-white dark:bg-zinc-800
                   rounded-xl shadow-sm hover:shadow-md transition-shadow">
      {/* Checkbox */}
      <button
        onClick={() => toggleTodo(todo.id)}
        aria-label="완료 토글"
        className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center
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

      {/* Content */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <div className="flex flex-col gap-2">
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter')  commitEdit();
                if (e.key === 'Escape') { setDraft(todo.text); setDateDraft(todo.dueDate ?? ''); setEditing(false); }
              }}
              maxLength={200}
              className="w-full bg-transparent border-b-2 border-indigo-500 outline-none
                         text-sm text-zinc-800 dark:text-zinc-100 py-0.5"
            />
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={dateDraft}
                onChange={(e) => setDateDraft(e.target.value)}
                className="text-xs px-2 py-1 rounded-lg border border-zinc-200 dark:border-zinc-600
                           bg-zinc-50 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200
                           outline-none focus:border-indigo-400 cursor-pointer"
              />
              <button
                onClick={commitEdit}
                className="text-xs px-3 py-1 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 cursor-pointer"
              >
                저장
              </button>
              <button
                onClick={() => { setDraft(todo.text); setDateDraft(todo.dueDate ?? ''); setEditing(false); }}
                className="text-xs px-3 py-1 text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 cursor-pointer"
              >
                취소
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            <span
              onDoubleClick={() => setEditing(true)}
              className={`text-sm break-all cursor-text
                          ${todo.completed
                            ? 'line-through text-zinc-400 dark:text-zinc-500'
                            : 'text-zinc-800 dark:text-zinc-100'}`}
            >
              {todo.text}
            </span>
            {todo.dueDate && (
              <DueDateBadge dueDate={todo.dueDate} completed={todo.completed} />
            )}
          </div>
        )}
      </div>

      {/* Actions */}
      {!editing && (
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity mt-0.5">
          <button
            onClick={() => setEditing(true)}
            aria-label="편집"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-indigo-500
                       hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors cursor-pointer"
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
                       hover:bg-red-50 dark:hover:bg-red-950 transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1H5" />
            </svg>
          </button>
        </div>
      )}
    </li>
  );
}
