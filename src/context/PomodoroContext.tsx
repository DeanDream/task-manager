import {
  createContext,
  useCallback,
  useEffect,
  useReducer,
  useRef,
  type Dispatch,
  type ReactNode,
} from 'react';
import type { PomodoroState } from '../types/pomodoro';
import {
  pomodoroReducer,
  initialPomodoroState,
  type PomodoroAction,
} from '../reducers/pomodoroReducer';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { STORAGE_KEYS, DEFAULT_POMODORO_SETTINGS } from '../utils/constants';
import { sendNotification, requestNotificationPermission } from '../utils/notification';
import { useTasks } from '../hooks/useTasks';

interface PomodoroContextValue {
  state: PomodoroState;
  dispatch: Dispatch<PomodoroAction>;
  start: () => void;
  pause: () => void;
  reset: () => void;
  bindTask: (taskId: string) => void;
  unbindTask: () => void;
}

export const PomodoroContext = createContext<PomodoroContextValue | null>(null);

export function PomodoroProvider({ children }: { children: ReactNode }) {
  const { incrementPomodoro } = useTasks();

  const [state, dispatch] = useReducer(pomodoroReducer, initialPomodoroState, (init) => {
    const settings = loadFromStorage(STORAGE_KEYS.POMODORO_SETTINGS, DEFAULT_POMODORO_SETTINGS);
    const sessions = loadFromStorage(STORAGE_KEYS.POMODORO_SESSIONS, []);
    return { ...init, settings, sessions, timeRemaining: settings.workMinutes * 60 };
  });

  const intervalRef = useRef<ReturnType<typeof setInterval>>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Timer tick
  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = setInterval(() => {
        const s = stateRef.current;
        if (s.timeRemaining <= 1) {
          dispatch({ type: 'PHASE_COMPLETE' });

          // Notify
          if (s.phase === 'work') {
            sendNotification('🍅 番茄完成！', '休息一下吧');
            if (s.boundTaskId) incrementPomodoro(s.boundTaskId);
          } else {
            sendNotification('⏰ 休息結束！', '準備開始下一個番茄');
          }
        } else {
          dispatch({ type: 'TICK' });
        }
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [state.isRunning, incrementPomodoro]);

  // Persist settings & sessions
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.POMODORO_SETTINGS, state.settings);
  }, [state.settings]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.POMODORO_SESSIONS, state.sessions);
  }, [state.sessions]);

  const start = useCallback(() => {
    requestNotificationPermission();
    dispatch({ type: 'START' });
  }, []);

  const pause = useCallback(() => dispatch({ type: 'PAUSE' }), []);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);
  const bindTask = useCallback((taskId: string) => dispatch({ type: 'BIND_TASK', taskId }), []);
  const unbindTask = useCallback(() => dispatch({ type: 'UNBIND_TASK' }), []);

  return (
    <PomodoroContext.Provider
      value={{ state, dispatch, start, pause, reset, bindTask, unbindTask }}
    >
      {children}
    </PomodoroContext.Provider>
  );
}
