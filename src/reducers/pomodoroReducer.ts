import type { PomodoroState, PomodoroSettings, PomodoroSession } from '../types/pomodoro';
import { DEFAULT_POMODORO_SETTINGS } from '../utils/constants';
import { generateId } from '../utils/id';

export type PomodoroAction =
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESET' }
  | { type: 'TICK' }
  | { type: 'PHASE_COMPLETE' }
  | { type: 'BIND_TASK'; taskId: string }
  | { type: 'UNBIND_TASK' }
  | { type: 'UPDATE_SETTINGS'; settings: Partial<PomodoroSettings> }
  | { type: 'LOAD_STATE'; settings: PomodoroSettings; sessions: PomodoroSession[] };

export const initialPomodoroState: PomodoroState = {
  phase: 'idle',
  timeRemaining: DEFAULT_POMODORO_SETTINGS.workMinutes * 60,
  isRunning: false,
  completedInCycle: 0,
  totalCompleted: 0,
  boundTaskId: null,
  settings: DEFAULT_POMODORO_SETTINGS,
  sessions: [],
};

export function pomodoroReducer(state: PomodoroState, action: PomodoroAction): PomodoroState {
  switch (action.type) {
    case 'START': {
      if (state.phase === 'idle') {
        return {
          ...state,
          phase: 'work',
          timeRemaining: state.settings.workMinutes * 60,
          isRunning: true,
        };
      }
      return { ...state, isRunning: true };
    }

    case 'PAUSE':
      return { ...state, isRunning: false };

    case 'RESET':
      return {
        ...state,
        phase: 'idle',
        timeRemaining: state.settings.workMinutes * 60,
        isRunning: false,
        completedInCycle: 0,
      };

    case 'TICK':
      if (!state.isRunning || state.timeRemaining <= 0) return state;
      return { ...state, timeRemaining: state.timeRemaining - 1 };

    case 'PHASE_COMPLETE': {
      const now = new Date().toISOString();
      const session: PomodoroSession = {
        id: generateId(),
        taskId: state.boundTaskId,
        startedAt: now,
        completedAt: now,
        phase: state.phase === 'idle' ? 'work' : state.phase,
      };

      if (state.phase === 'work') {
        const newCompleted = state.completedInCycle + 1;
        const needsLongBreak = newCompleted >= state.settings.longBreakInterval;

        return {
          ...state,
          phase: needsLongBreak ? 'longBreak' : 'break',
          timeRemaining: needsLongBreak
            ? state.settings.longBreakMinutes * 60
            : state.settings.breakMinutes * 60,
          completedInCycle: needsLongBreak ? 0 : newCompleted,
          totalCompleted: state.totalCompleted + 1,
          isRunning: false,
          sessions: [...state.sessions, session],
        };
      }

      // Break completed → back to work
      return {
        ...state,
        phase: 'work',
        timeRemaining: state.settings.workMinutes * 60,
        isRunning: false,
        sessions: [...state.sessions, session],
      };
    }

    case 'BIND_TASK':
      return { ...state, boundTaskId: action.taskId };

    case 'UNBIND_TASK':
      return { ...state, boundTaskId: null };

    case 'UPDATE_SETTINGS': {
      const newSettings = { ...state.settings, ...action.settings };
      const timeRemaining =
        state.phase === 'idle' || state.phase === 'work'
          ? newSettings.workMinutes * 60
          : state.phase === 'break'
            ? newSettings.breakMinutes * 60
            : newSettings.longBreakMinutes * 60;

      return {
        ...state,
        settings: newSettings,
        timeRemaining: state.isRunning ? state.timeRemaining : timeRemaining,
      };
    }

    case 'LOAD_STATE':
      return {
        ...state,
        settings: action.settings,
        sessions: action.sessions,
        timeRemaining: action.settings.workMinutes * 60,
      };

    default:
      return state;
  }
}
