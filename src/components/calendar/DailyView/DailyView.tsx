import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useFilter } from '../../../hooks/useFilter';
import { useTasksByDate } from '../../../hooks/useTasksByDate';
import { toDateString, formatDisplayDate, isToday, addDays } from '../../../utils/date';
import { DraggableTaskCard } from '../../task/DraggableTaskCard/DraggableTaskCard';
import { TaskList } from '../../task/TaskList/TaskList';
import { TaskForm } from '../../task/TaskForm/TaskForm';
import { CategoryFilter } from '../../filter/CategoryFilter/CategoryFilter';
import type { Task } from '../../../types/task';
import styles from './DailyView.module.css';

interface DailyViewProps {
  onBindPomodoro?: (taskId: string) => void;
}

// 快速拖放目標格
function DropZone({ date, label }: { date: Date; label: string }) {
  const dateStr = toDateString(date);
  const { setNodeRef, isOver } = useDroppable({
    id: `cell-${dateStr}`,
    data: { date: dateStr },
  });

  return (
    <div
      ref={setNodeRef}
      className={`${styles.dropZone} ${isOver ? styles.dropZoneOver : ''}`}
    >
      <span className={styles.dropZoneLabel}>{label}</span>
      <span className={styles.dropZoneDate}>{formatDisplayDate(date)}</span>
    </div>
  );
}

export function DailyView({ onBindPomodoro }: DailyViewProps) {
  const { currentDate } = useFilter();
  const dateStr = toDateString(currentDate);
  const tasks = useTasksByDate(dateStr);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const incomplete = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);
  const today = isToday(currentDate);

  const { setNodeRef } = useDroppable({ id: `cell-${dateStr}`, data: { date: dateStr } });

  // 快速拖放目標：明天、後天、下週
  const tomorrow = addDays(currentDate, 1);
  const dayAfter = addDays(currentDate, 2);
  const nextWeek = addDays(currentDate, 7);

  return (
    <div className={styles.daily}>
      <div className={styles.header}>
        <div className={styles.dateInfo}>
          <h2 className={styles.dateTitle}>
            {formatDisplayDate(currentDate)}
            {today && <span className={styles.todayBadge}>今天</span>}
          </h2>
          <span className={styles.taskCount}>
            {incomplete.length} 項待辦 · {completed.length} 項完成
          </span>
        </div>
        <CategoryFilter />
      </div>

      {/* 快速拖放區 */}
      <div className={styles.dropZones}>
        <span className={styles.dropZonesLabel}>拖曳至 →</span>
        <DropZone date={tomorrow} label="明天" />
        <DropZone date={dayAfter} label="後天" />
        <DropZone date={nextWeek} label="下週" />
      </div>

      <div className={styles.content} ref={setNodeRef}>
        {editingTask ? (
          <TaskForm
            date={dateStr}
            editTask={editingTask}
            onClose={() => setEditingTask(null)}
          />
        ) : (
          <TaskForm date={dateStr} />
        )}

        {incomplete.length > 0 && (
          <div className={styles.section}>
            <SortableContext items={incomplete.map((t) => t.id)} strategy={verticalListSortingStrategy}>
              <div className={styles.taskList}>
                {incomplete.map((task) => (
                  <DraggableTaskCard
                    key={task.id}
                    task={task}
                    onEdit={setEditingTask}
                    onBindPomodoro={onBindPomodoro}
                  />
                ))}
              </div>
            </SortableContext>
          </div>
        )}

        {completed.length > 0 && (
          <div className={styles.section}>
            <div className={styles.sectionLabel}>已完成</div>
            <TaskList tasks={completed} onEdit={setEditingTask} />
          </div>
        )}

        {tasks.length === 0 && (
          <div className={styles.empty}>
            <p>📭</p>
            <p>這天還沒有任務</p>
            <p className={styles.emptyHint}>點擊上方「新增任務」開始規劃</p>
          </div>
        )}
      </div>
    </div>
  );
}
