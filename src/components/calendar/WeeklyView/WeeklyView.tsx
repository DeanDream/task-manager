import { useMemo } from 'react';
import { useFilter } from '../../../hooks/useFilter';
import { useTasksGroupedByDate } from '../../../hooks/useTasksByDate';
import { getWeekDays, toDateString, WEEKDAY_LABELS } from '../../../utils/date';
import { CategoryFilter } from '../../filter/CategoryFilter/CategoryFilter';
import { CalendarCell } from '../CalendarCell/CalendarCell';
import styles from './WeeklyView.module.css';

export function WeeklyView() {
  const { currentDate, setCurrentDate, setViewMode } = useFilter();

  const weekDays = useMemo(() => getWeekDays(currentDate), [currentDate]);
  const dateStrings = useMemo(() => weekDays.map(toDateString), [weekDays]);
  const grouped = useTasksGroupedByDate(dateStrings);

  const handleDateClick = (date: Date) => {
    setCurrentDate(date);
    setViewMode('daily');
  };

  return (
    <div className={styles.weekly}>
      <div className={styles.header}>
        <CategoryFilter />
      </div>
      <div className={styles.grid}>
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className={styles.dayLabel}>
            {label}
          </div>
        ))}
        {weekDays.map((day, i) => (
          <CalendarCell
            key={dateStrings[i]}
            date={day}
            dateStr={dateStrings[i]}
            tasks={grouped.get(dateStrings[i]) ?? []}
            referenceDate={currentDate}
            variant="weekly"
            onDateClick={handleDateClick}
          />
        ))}
      </div>
    </div>
  );
}
