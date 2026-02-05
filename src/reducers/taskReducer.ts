import type { Task } from '../types/task';

// ── Action Types ─────────────────────────────

export type TaskAction =
  | { type: 'LOAD_TASKS'; tasks: Task[] }
  | { type: 'ADD_TASK'; task: Task }
  | { type: 'UPDATE_TASK'; task: Task }
  | { type: 'DELETE_TASK'; id: string }
  | { type: 'TOGGLE_COMPLETE'; id: string }
  | { type: 'RESCHEDULE_TASK'; id: string; newDate: string }
  | { type: 'REORDER_TASKS'; date: string; orderedIds: string[] }
  | { type: 'INCREMENT_POMODORO'; id: string };

// ── Reducer ──────────────────────────────────

export function taskReducer(state: Task[], action: TaskAction): Task[] {
  const now = new Date().toISOString();

  switch (action.type) {
    case 'LOAD_TASKS':
      return action.tasks;

    case 'ADD_TASK':
      return [...state, action.task];

    case 'UPDATE_TASK':
      return state.map((t) =>
        t.id === action.task.id ? { ...action.task, updatedAt: now } : t
      );

    case 'DELETE_TASK':
      return state.filter((t) => t.id !== action.id);

    case 'TOGGLE_COMPLETE':
      return state.map((t) =>
        t.id === action.id
          ? { ...t, completed: !t.completed, updatedAt: now }
          : t
      );

    case 'RESCHEDULE_TASK':
      return state.map((t) =>
        t.id === action.id
          ? { ...t, date: action.newDate, updatedAt: now }
          : t
      );

    case 'REORDER_TASKS': {
      const idToOrder = new Map(action.orderedIds.map((id, i) => [id, i]));
      return state.map((t) => {
        if (t.date === action.date && idToOrder.has(t.id)) {
          return { ...t, sortOrder: idToOrder.get(t.id)!, updatedAt: now };
        }
        return t;
      });
    }

    case 'INCREMENT_POMODORO':
      return state.map((t) =>
        t.id === action.id
          ? { ...t, completedPomodoros: t.completedPomodoros + 1, updatedAt: now }
          : t
      );

    default:
      return state;
  }
}
