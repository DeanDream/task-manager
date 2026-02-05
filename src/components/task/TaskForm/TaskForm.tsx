import { useState, useRef, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { useTasks } from '../../../hooks/useTasks';
import { useFilter } from '../../../hooks/useFilter';
import { CATEGORY_LIST } from '../../../utils/constants';
import { toDateString } from '../../../utils/date';
import type { CategoryId } from '../../../types/task';
import type { Task } from '../../../types/task';
import styles from './TaskForm.module.css';

interface TaskFormProps {
  date?: string;
  editTask?: Task | null;
  onClose?: () => void;
}

export function TaskForm({ date, editTask, onClose }: TaskFormProps) {
  const { addTask, updateTask } = useTasks();
  const { currentDate } = useFilter();

  const [isOpen, setIsOpen] = useState(!!editTask);
  const [title, setTitle] = useState(editTask?.title ?? '');
  const [notes, setNotes] = useState(editTask?.notes ?? '');
  const [category, setCategory] = useState<CategoryId>(editTask?.category ?? 'work');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const targetDate = date ?? toDateString(currentDate);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    if (editTask) {
      updateTask({
        ...editTask,
        title: trimmed,
        notes: notes.trim() || undefined,
        category,
      });
      onClose?.();
    } else {
      addTask(trimmed, category, targetDate, notes.trim() || undefined);
      setTitle('');
      setNotes('');
    }
  };

  const handleCancel = () => {
    setIsOpen(false);
    setTitle('');
    setNotes('');
    onClose?.();
  };

  if (!isOpen && !editTask) {
    return (
      <button className={styles.addBtn} onClick={() => setIsOpen(true)}>
        <Plus size={16} />
        <span>新增任務</span>
      </button>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        className={styles.input}
        type="text"
        placeholder="輸入任務名稱..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') handleCancel();
        }}
      />
      <input
        className={styles.notesInput}
        type="text"
        placeholder="備註（選填）"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <div className={styles.row}>
        <div className={styles.categories}>
          {CATEGORY_LIST.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`${styles.catBtn} ${category === cat.id ? styles.catActive : ''}`}
              style={{ '--cat-color': cat.colorVar, '--cat-bg': cat.bgVar } as React.CSSProperties}
              onClick={() => setCategory(cat.id)}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
        <div className={styles.formActions}>
          <button type="button" className={styles.cancelBtn} onClick={handleCancel}>
            <X size={14} />
          </button>
          <button type="submit" className={styles.submitBtn} disabled={!title.trim()}>
            {editTask ? '更新' : '新增'}
          </button>
        </div>
      </div>
    </form>
  );
}
