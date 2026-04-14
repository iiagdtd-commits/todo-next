'use client';

import { useTodoStore, selectFiltered } from '@/store/useTodoStore';
import TodoItem from './TodoItem';

export default function TodoList() {
  const todos  = useTodoStore((s) => s.todos);
  const filter = useTodoStore((s) => s.filter);
  const filtered = selectFiltered(todos, filter);

  const emptyMessages = {
    all:       { icon: '📋', text: '할 일을 추가해보세요!' },
    active:    { icon: '✅', text: '미완료 항목이 없습니다.' },
    completed: { icon: '🎉', text: '완료된 항목이 없습니다.' },
  } as const;

  if (filtered.length === 0) {
    const { icon, text } = emptyMessages[filter];
    return (
      <div className="flex flex-col items-center justify-center py-16 text-zinc-400 dark:text-zinc-600">
        <span className="text-4xl mb-3">{icon}</span>
        <p className="text-sm">{text}</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {filtered.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
