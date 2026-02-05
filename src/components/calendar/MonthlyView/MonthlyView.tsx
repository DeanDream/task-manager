import { useMemo } from 'react';
import { useFilter } from '../../../hooks/useFilter';
import { useTasksGroupedByDate } from '../../../hooks/useTasksByDate';
import { getMonthCalendarDays, toDateString, WEEKDAY_LABELS } from '../../../utils/date';
import { CategoryFilter } from '../../filter/CategoryFilter/CategoryFilter';
import { CalendarCell } from '../CalendarCell/CalendarCell';
import styles from './MonthlyView.module.css';

export function MonthlyView() {
  const { currentDate, setCurrentDate, setViewMode } = useFilter();

  const days = useMemo(() => getMonthCalendarDays(currentDate), [currentDate]);
  const dateStrings = useMemo(() => days.map(toDateString), [days]);
  const grouped = useTasksGroupedByDate(dateStrings);

  const handleDateClick = (date: Date) => {
    setCurrentDate(date);
    setViewMode('daily');
  };

  return (
    <div className={styles.monthly}>
      <div className={styles.header}>
        <CategoryFilter />
      </div>
      <div className={styles.grid}>
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className={styles.dayLabel}>
            {label}
          </div>
        ))}
        {days.map((day, i) => (
          <CalendarCell
            key={dateStrings[i]}
            date={day}
            dateStr={dateStrings[i]}
            tasks={grouped.get(dateStrings[i]) ?? []}
            referenceDate={currentDate}
            variant="monthly"
            onDateClick={handleDateClick}
          />
        ))}
      </div>
    </div>
  );
}
