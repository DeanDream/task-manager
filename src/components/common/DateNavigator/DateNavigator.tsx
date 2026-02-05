import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useFilter } from '../../../hooks/useFilter';
import {
  formatDisplayDate,
  formatMonthYear,
  formatWeekRange,
  addDays,
  subDays,
  addWeeks,
  subWeeks,
  addMonths,
  subMonths,
} from '../../../utils/date';
import styles from './DateNavigator.module.css';

export function DateNavigator() {
  const { currentDate, setCurrentDate, viewMode } = useFilter();

  const goBack = () => {
    if (viewMode === 'daily') setCurrentDate(subDays(currentDate, 1));
    else if (viewMode === 'weekly') setCurrentDate(subWeeks(currentDate, 1));
    else setCurrentDate(subMonths(currentDate, 1));
  };

  const goForward = () => {
    if (viewMode === 'daily') setCurrentDate(addDays(currentDate, 1));
    else if (viewMode === 'weekly') setCurrentDate(addWeeks(currentDate, 1));
    else setCurrentDate(addMonths(currentDate, 1));
  };

  const goToday = () => setCurrentDate(new Date());

  const displayLabel =
    viewMode === 'daily'
      ? formatDisplayDate(currentDate)
      : viewMode === 'weekly'
        ? formatWeekRange(currentDate)
        : formatMonthYear(currentDate);

  return (
    <div className={styles.nav}>
      <button className={styles.arrowBtn} onClick={goBack} aria-label="上一個">
        <ChevronLeft size={18} />
      </button>

      <button className={styles.todayBtn} onClick={goToday}>
        今天
      </button>

      <span className={styles.label}>{displayLabel}</span>

      <button className={styles.arrowBtn} onClick={goForward} aria-label="下一個">
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
