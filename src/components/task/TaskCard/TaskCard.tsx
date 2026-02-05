import { Check, GripVertical, Trash2, Timer, Pencil } from 'lucide-react';
import { useTasks } from '../../../hooks/useTasks';
import { CATEGORIES } from '../../../utils/constants';
import type { Task } from '../../../types/task';
import styles from './TaskCard.module.css';

interface TaskCardProps {
  task: Task;
  dragHandleProps?: Record<string, unknown>;
  onEdit?: (task: Task) => void;
  onBindPomodoro?: (taskId: string) => void;
  compact?: boolean;
}

export function TaskCard({ task, dragHandleProps, onEdit, onBindPomodoro, compact }: TaskCardProps) {
  const { toggleComplete, deleteTask } = useTasks();
  const cat = CATEGORIES[task.category];

  return (
    <div
      className={`${styles.card} ${task.completed ? styles.completed : ''} ${compact ? styles.compact : ''}`}
      style={{ '--cat-color': cat.colorVar, '--cat-bg': cat.bgVar } as React.CSSProperties}
    >
      <div className={styles.left}>
        {dragHandleProps && (
          <span className={styles.grip} {...dragHandleProps}>
            <GripVertical size={14} />
          </span>
        )}
        <button
          className={styles.checkbox}
          onClick={(e) => {
            e.stopPropagation();
            toggleComplete(task.id);
          }}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label={task.completed ? '標記未完成' : '標記完成'}
        >
          {task.completed && <Check size={12} strokeWidth={3} />}
        </button>
      </div>

      <div className={styles.content}>
        <span className={styles.title}>{task.title}</span>
        {task.notes && !compact && (
          <span className={styles.notes}>{task.notes}</span>
        )}
      </div>

      <div className={styles.meta}>
        <span className={styles.badge}>
          {cat.emoji} {cat.label}
        </span>
        {task.completedPomodoros > 0 && (
          <span className={styles.pomodoro}>
            🍅 {task.completedPomodoros}
          </span>
        )}
      </div>

      <div className={styles.actions}>
        {onBindPomodoro && !task.completed && (
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              onBindPomodoro(task.id);
            }}
            onPointerDown={(e) => e.stopPropagation()}
            title="綁定番茄鐘"
          >
            <Timer size={14} />
          </button>
        )}
        {onEdit && (
          <button
            className={styles.actionBtn}
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
            onPointerDown={(e) => e.stopPropagation()}
            title="編輯"
          >
            <Pencil size={14} />
          </button>
        )}
        <button
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={(e) => {
            e.stopPropagation();
            deleteTask(task.id);
          }}
          onPointerDown={(e) => e.stopPropagation()}
          title="刪除"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
