import AddTodo   from '@/components/AddTodo';
import FilterBar from '@/components/FilterBar';
import TodoList  from '@/components/TodoList';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-900 px-4 py-12 transition-colors">
      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-extrabold text-indigo-500 mb-8 tracking-tight">
          Todo
        </h1>
        <AddTodo />
        <FilterBar />
        <TodoList />
      </div>
    </main>
  );
}
