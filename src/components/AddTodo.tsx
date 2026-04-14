'use client';

import { useState } from 'react';
import { useTodoStore } from '@/store/useTodoStore';

export default function AddTodo() {
  const addTodo = useTodoStore((s) => s.addTodo);
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addTodo(trimmed);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="새 할 일을 입력하세요..."
        maxLength={200}
        className="flex-1 px-4 py-3 rounded-xl border-2 border-zinc-200 dark:border-zinc-700
                   bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100
                   placeholder:text-zinc-400 dark:placeholder:text-zinc-500
                   outline-none focus:border-indigo-500 dark:focus:border-indigo-400
                   focus:ring-2 focus:ring-indigo-500/20 transition-all text-sm"
      />
      <button
        type="submit"
        className="px-5 py-3 bg-indigo-500 hover:bg-indigo-600 active:scale-95
                   text-white text-sm font-semibold rounded-xl transition-all
                   shadow-sm hover:shadow-md cursor-pointer"
      >
        추가
      </button>
    </form>
  );
}
