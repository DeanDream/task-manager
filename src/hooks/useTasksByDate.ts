import { useMemo } from 'react';
import { useTasks } from './useTasks';
import { useFilter } from './useFilter';
import type { Task } from '../types/task';

export function useTasksByDate(date: string): Task[] {
  const { tasks } = useTasks();
  const { activeCategories } = useFilter();

  return useMemo(() => {
    return tasks
      .filter((t) => t.date === date && activeCategories.has(t.category))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [tasks, date, activeCategories]);
}

export function useTasksGroupedByDate(dates: string[]): Map<string, Task[]> {
  const { tasks } = useTasks();
  const { activeCategories } = useFilter();

  return useMemo(() => {
    const map = new Map<string, Task[]>();
    for (const date of dates) {
      map.set(date, []);
    }
    for (const task of tasks) {
      if (!activeCategories.has(task.category)) continue;
      const list = map.get(task.date);
      if (list) list.push(task);
    }
    // Sort each date's tasks
    for (const [, list] of map) {
      list.sort((a, b) => a.sortOrder - b.sortOrder);
    }
    return map;
  }, [tasks, dates, activeCategories]);
}
