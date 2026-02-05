export type CategoryId = 'work' | 'personal' | 'learning';

export interface CategoryConfig {
  id: CategoryId;
  label: string;
  emoji: string;
  colorVar: string;
  bgVar: string;
}

export interface Task {
  id: string;
  title: string;
  notes?: string;
  category: CategoryId;
  date: string; // 'YYYY-MM-DD'
  completed: boolean;
  completedPomodoros: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}
