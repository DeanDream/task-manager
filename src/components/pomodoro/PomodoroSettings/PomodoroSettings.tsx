import { useState } from 'react';
import { Settings, ChevronDown, ChevronUp } from 'lucide-react';
import { usePomodoro } from '../../../hooks/usePomodoro';
import styles from './PomodoroSettings.module.css';

export function PomodoroSettings() {
  const { state, dispatch } = usePomodoro();
  const [isOpen, setIsOpen] = useState(false);
  const { settings } = state;

  const update = (key: string, value: number) => {
    if (value < 1) return;
    dispatch({ type: 'UPDATE_SETTINGS', settings: { [key]: value } });
  };

  return (
    <div className={styles.wrapper}>
      <button
        className={styles.toggleBtn}
        onClick={() => setIsOpen((v) => !v)}
      >
        <Settings size={14} />
        <span>設定</span>
        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.field}>
            <label>工作時間（分鐘）</label>
            <input
              type="number"
              min={1}
              max={120}
              value={settings.workMinutes}
              onChange={(e) => update('workMinutes', Number(e.target.value))}
            />
          </div>
          <div className={styles.field}>
            <label>短休息（分鐘）</label>
            <input
              type="number"
              min={1}
              max={60}
              value={settings.breakMinutes}
              onChange={(e) => update('breakMinutes', Number(e.target.value))}
            />
          </div>
          <div className={styles.field}>
            <label>長休息（分鐘）</label>
            <input
              type="number"
              min={1}
              max={60}
              value={settings.longBreakMinutes}
              onChange={(e) => update('longBreakMinutes', Number(e.target.value))}
            />
          </div>
          <div className={styles.field}>
            <label>長休息間隔（番茄數）</label>
            <input
              type="number"
              min={2}
              max={10}
              value={settings.longBreakInterval}
              onChange={(e) => update('longBreakInterval', Number(e.target.value))}
            />
          </div>
        </div>
      )}
    </div>
  );
}
