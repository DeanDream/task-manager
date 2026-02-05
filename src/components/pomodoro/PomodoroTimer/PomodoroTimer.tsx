import { useMemo } from 'react';
import { X } from 'lucide-react';
import { usePomodoro } from '../../../hooks/usePomodoro';
import { useTasks } from '../../../hooks/useTasks';
import { CircularProgress } from '../CircularProgress/CircularProgress';
import { PomodoroControls } from '../PomodoroControls/PomodoroControls';
import { PomodoroStats } from '../PomodoroStats/PomodoroStats';
import { PomodoroSettings } from '../PomodoroSettings/PomodoroSettings';
import styles from './PomodoroTimer.module.css';

const PHASE_LABELS: Record<string, string> = {
  idle: '準備開始',
  work: '專注工作中',
  break: '短休息',
  longBreak: '長休息',
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function PomodoroTimer() {
  const { state, unbindTask } = usePomodoro();
  const { tasks } = useTasks();

  const { phase, timeRemaining, settings, boundTaskId } = state;

  const totalSeconds = useMemo(() => {
    switch (phase) {
      case 'work':
      case 'idle':
        return settings.workMinutes * 60;
      case 'break':
        return settings.breakMinutes * 60;
      case 'longBreak':
        return settings.longBreakMinutes * 60;
    }
  }, [phase, settings]);

  const progress = 1 - timeRemaining / totalSeconds;

  const color =
    phase === 'work' || phase === 'idle'
      ? 'var(--color-pomodoro)'
      : 'var(--color-break)';

  const boundTask = boundTaskId ? tasks.find((t) => t.id === boundTaskId) : null;

  return (
    <div className={styles.timer}>
      <h3 className={styles.title}>🍅 番茄鐘</h3>

      <div className={styles.circle}>
        <CircularProgress progress={progress} size={190} strokeWidth={8} color={color}>
          <div className={styles.timeDisplay}>
            <span className={styles.time}>{formatTime(timeRemaining)}</span>
            <span className={styles.phase}>{PHASE_LABELS[phase]}</span>
          </div>
        </CircularProgress>
      </div>

      <PomodoroControls />

      {boundTask && (
        <div className={styles.boundTask}>
          <span className={styles.boundLabel}>綁定任務</span>
          <div className={styles.boundInfo}>
            <span className={styles.boundTitle}>{boundTask.title}</span>
            <button
              className={styles.unbindBtn}
              onClick={unbindTask}
              title="解除綁定"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      <PomodoroStats />
      <PomodoroSettings />
    </div>
  );
}
