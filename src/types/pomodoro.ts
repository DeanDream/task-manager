export type PomodoroPhase = 'idle' | 'work' | 'break' | 'longBreak';

export interface PomodoroSettings {
  workMinutes: number;
  breakMinutes: number;
  longBreakMinutes: number;
  longBreakInterval: number;
}

export interface PomodoroSession {
  id: string;
  taskId: string | null;
  startedAt: string;
  completedAt: string;
  phase: 'work' | 'break' | 'longBreak';
}

export interface PomodoroState {
  phase: PomodoroPhase;
  timeRemaining: number; // seconds
  isRunning: boolean;
  completedInCycle: number;
  totalCompleted: number;
  boundTaskId: string | null;
  settings: PomodoroSettings;
  sessions: PomodoroSession[];
}
