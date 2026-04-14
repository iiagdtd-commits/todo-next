'use client';

import { useTodoStore } from '@/store/useTodoStore';
import type { FilterType } from '@/types/todo';

const FILTERS: { label: string; value: FilterType }[] = [
  { label: '전체',   value: 'all' },
  { label: '미완료', value: 'active' },
  { label: '완료',   value: 'completed' },
];

export default function FilterBar() {
  const filter        = useTodoStore((s) => s.filter);
  const setFilter     = useTodoStore((s) => s.setFilter);
  const clearCompleted = useTodoStore((s) => s.clearCompleted);
  const todos          = useTodoStore((s) => s.todos);

  const activeCount    = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) =>  t.completed).length;

  return (
    <div className="flex items-center justify-between mb-4">
      {/* Filter Buttons */}
      <div className="flex gap-1.5">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer
                        ${filter === value
                          ? 'bg-indigo-500 text-white shadow-sm'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 dark:hover:text-indigo-400 border border-zinc-200 dark:border-zinc-700'
                        }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Right: count + clear */}
      <div className="flex items-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
        <span>{activeCount}개 남음</span>
        {completedCount > 0 && (
          <button
            onClick={clearCompleted}
            className="hover:text-red-500 transition-colors cursor-pointer"
          >
            완료 삭제
          </button>
        )}
      </div>
    </div>
  );
}
