import { Calendar, CalendarDays, CalendarRange } from 'lucide-react';
import { useFilter } from '../../../hooks/useFilter';
import type { ViewMode } from '../../../types/calendar';
import styles from './ViewSwitcher.module.css';

const VIEW_OPTIONS: { mode: ViewMode; label: string; Icon: typeof Calendar }[] = [
  { mode: 'daily', label: '日', Icon: Calendar },
  { mode: 'weekly', label: '週', Icon: CalendarRange },
  { mode: 'monthly', label: '月', Icon: CalendarDays },
];

export function ViewSwitcher() {
  const { viewMode, setViewMode } = useFilter();

  return (
    <div className={styles.switcher}>
      {VIEW_OPTIONS.map(({ mode, label, Icon }) => (
        <button
          key={mode}
          className={`${styles.btn} ${viewMode === mode ? styles.active : ''}`}
          onClick={() => setViewMode(mode)}
          aria-label={`${label}視圖`}
        >
          <Icon size={16} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
