import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Todo, FilterType } from '@/types/todo';

interface TodoState {
  todos: Todo[];
  filter: FilterType;
  addTodo: (text: string, dueDate?: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string, dueDate?: string) => void;
  clearCompleted: () => void;
  setFilter: (filter: FilterType) => void;
}

export const useTodoStore = create<TodoState>()(
  persist(
    (set) => ({
      todos: [],
      filter: 'all',

      addTodo: (text, dueDate) =>
        set((s) => ({
          todos: [
            { id: crypto.randomUUID(), text, dueDate, completed: false, createdAt: Date.now() },
            ...s.todos,
          ],
        })),

      toggleTodo: (id) =>
        set((s) => ({
          todos: s.todos.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      deleteTodo: (id) =>
        set((s) => ({ todos: s.todos.filter((t) => t.id !== id) })),

      editTodo: (id, text, dueDate) =>
        set((s) => ({
          todos: s.todos.map((t) =>
            t.id === id ? { ...t, text, dueDate } : t
          ),
        })),

      clearCompleted: () =>
        set((s) => ({ todos: s.todos.filter((t) => !t.completed) })),

      setFilter: (filter) => set({ filter }),
    }),
    { name: 'todo-storage' }
  )
);

export const selectFiltered = (todos: Todo[], filter: FilterType) => {
  if (filter === 'active')    return todos.filter((t) => !t.completed);
  if (filter === 'completed') return todos.filter((t) =>  t.completed);
  return todos;
};
