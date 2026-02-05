import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { usePomodoro } from '../../../hooks/usePomodoro';
import styles from './PomodoroControls.module.css';

export function PomodoroControls() {
  const { state, start, pause, reset, dispatch } = usePomodoro();
  const { isRunning, phase } = state;

  return (
    <div className={styles.controls}>
      <button
        className={styles.secondaryBtn}
        onClick={reset}
        title="重置"
        disabled={phase === 'idle' && !isRunning}
      >
        <RotateCcw size={18} />
      </button>

      <button
        className={styles.primaryBtn}
        onClick={isRunning ? pause : start}
        aria-label={isRunning ? '暫停' : '開始'}
      >
        {isRunning ? <Pause size={24} /> : <Play size={24} />}
      </button>

      {(phase === 'break' || phase === 'longBreak') && !isRunning && (
        <button
          className={styles.secondaryBtn}
          onClick={() => dispatch({ type: 'PHASE_COMPLETE' })}
          title="跳過休息"
        >
          <SkipForward size={18} />
        </button>
      )}
    </div>
  );
}
