import { usePomodoro } from '../../../hooks/usePomodoro';
import styles from './PomodoroStats.module.css';

export function PomodoroStats() {
  const { state } = usePomodoro();
  const { totalCompleted, completedInCycle, settings } = state;

  const dots = Array.from({ length: settings.longBreakInterval }, (_, i) => i < completedInCycle);

  return (
    <div className={styles.stats}>
      <div className={styles.row}>
        <span className={styles.label}>今日完成</span>
        <span className={styles.value}>🍅 {totalCompleted}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.label}>本輪進度</span>
        <div className={styles.dots}>
          {dots.map((filled, i) => (
            <span
              key={i}
              className={`${styles.dot} ${filled ? styles.filled : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
