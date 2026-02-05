import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskCard } from '../TaskCard/TaskCard';
import type { Task } from '../../../types/task';
import styles from './DraggableTaskCard.module.css';

interface DraggableTaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
  onBindPomodoro?: (taskId: string) => void;
  compact?: boolean;
}

export function DraggableTaskCard({ task, onEdit, onBindPomodoro, compact }: DraggableTaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: { task },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} className={styles.wrapper}>
      <TaskCard
        task={task}
        dragHandleProps={{ ...attributes, ...listeners }}
        onEdit={onEdit}
        onBindPomodoro={onBindPomodoro}
        compact={compact}
      />
    </div>
  );
}
