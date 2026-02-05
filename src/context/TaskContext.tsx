import {
  createContext,
  useCallback,
  useEffect,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import type { Task, CategoryId } from '../types/task';
import { taskReducer, type TaskAction } from '../reducers/taskReducer';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { generateId } from '../utils/id';
import { toDateString } from '../utils/date';
import { STORAGE_KEYS } from '../utils/constants';

// ── Context Shape ────────────────────────────

interface TaskContextValue {
  tasks: Task[];
  dispatch: Dispatch<TaskAction>;
  addTask: (title: string, category: CategoryId, date?: string, notes?: string) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  toggleComplete: (id: string) => void;
  rescheduleTask: (id: string, newDate: string) => void;
  incrementPomodoro: (id: string) => void;
}

export const TaskContext = createContext<TaskContextValue | null>(null);

// ── Provider ─────────────────────────────────

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, dispatch] = useReducer(
    taskReducer,
    [],
    () => loadFromStorage<Task[]>(STORAGE_KEYS.TASKS, [])
  );

  // Persist to localStorage on every change
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TASKS, tasks);
  }, [tasks]);

  const addTask = useCallback(
    (title: string, category: CategoryId, date?: string, notes?: string) => {
      const now = new Date().toISOString();
      const task: Task = {
        id: generateId(),
        title,
        notes,
        category,
        date: date ?? toDateString(new Date()),
        completed: false,
        completedPomodoros: 0,
        sortOrder: tasks.filter((t) => t.date === (date ?? toDateString(new Date()))).length,
        createdAt: now,
        updatedAt: now,
      };
      dispatch({ type: 'ADD_TASK', task });
    },
    [tasks]
  );

  const updateTask = useCallback((task: Task) => {
    dispatch({ type: 'UPDATE_TASK', task });
  }, []);

  const deleteTask = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TASK', id });
  }, []);

  const toggleComplete = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_COMPLETE', id });
  }, []);

  const rescheduleTask = useCallback((id: string, newDate: string) => {
    dispatch({ type: 'RESCHEDULE_TASK', id, newDate });
  }, []);

  const incrementPomodoro = useCallback((id: string) => {
    dispatch({ type: 'INCREMENT_POMODORO', id });
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        dispatch,
        addTask,
        updateTask,
        deleteTask,
        toggleComplete,
        rescheduleTask,
        incrementPomodoro,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
