import { useContext } from 'react';
import { PomodoroContext } from '../context/PomodoroContext';

export function usePomodoro() {
  const ctx = useContext(PomodoroContext);
  if (!ctx) throw new Error('usePomodoro must be used within PomodoroProvider');
  return ctx;
}
