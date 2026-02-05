import { useDroppable } from '@dnd-kit/core';
import { isToday, isSameMonth } from '../../../utils/date';
import type { Task } from '../../../types/task';
import { TaskCard } from '../../task/TaskCard/TaskCard';
import styles from './CalendarCell.module.css';

interface CalendarCellProps {
  date: Date;
  dateStr: string;
  tasks: Task[];
  referenceDate: Date;
  variant: 'weekly' | 'monthly';
  onDateClick?: (date: Date) => void;
}

export function CalendarCell({
  date,
  dateStr,
  tasks,
  referenceDate,
  variant,
  onDateClick,
}: CalendarCellProps) {
  const { setNodeRef, isOver } = useDroppable({ id: `cell-${dateStr}`, data: { date: dateStr } });
  const today = isToday(date);
  const sameMonth = isSameMonth(date, referenceDate);

  return (
    <div
      ref={setNodeRef}
      className={`${styles.cell} ${styles[variant]} ${today ? styles.today : ''} ${!sameMonth ? styles.otherMonth : ''} ${isOver ? styles.over : ''}`}
      onClick={() => onDateClick?.(date)}
    >
      <div className={styles.dateLabel}>
        <span className={`${styles.dateNum} ${today ? styles.todayNum : ''}`}>
          {date.getDate()}
        </span>
      </div>
      <div className={styles.tasks}>
        {variant === 'weekly'
          ? tasks.map((task) => <TaskCard key={task.id} task={task} compact />)
          : tasks.slice(0, 3).map((task) => (
              <div
                key={task.id}
                className={styles.dot}
                style={{
                  '--cat-color': `var(--color-${task.category})`,
                } as React.CSSProperties}
                title={task.title}
              >
                <span className={styles.dotIndicator} />
                <span className={styles.dotLabel}>{task.title}</span>
              </div>
            ))}
        {variant === 'monthly' && tasks.length > 3 && (
          <span className={styles.more}>+{tasks.length - 3} 項</span>
        )}
      </div>
    </div>
  );
}
