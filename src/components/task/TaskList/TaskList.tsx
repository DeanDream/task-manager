import type { Task } from '../../../types/task';
import { TaskCard } from '../TaskCard/TaskCard';
import styles from './TaskList.module.css';

interface TaskListProps {
  tasks: Task[];
  onEdit?: (task: Task) => void;
  onBindPomodoro?: (taskId: string) => void;
  compact?: boolean;
}

export function TaskList({ tasks, onEdit, onBindPomodoro, compact }: TaskListProps) {
  if (tasks.length === 0) return null;

  return (
    <div className={styles.list}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onBindPomodoro={onBindPomodoro}
          compact={compact}
        />
      ))}
    </div>
  );
}
