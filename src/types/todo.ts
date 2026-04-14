export type FilterType = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  text: string;
  dueDate?: string; // ISO date string: YYYY-MM-DD
  completed: boolean;
  createdAt: number;
}
