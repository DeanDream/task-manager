import { useState, useCallback, type ReactNode } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  pointerWithin,
  type DragStartEvent,
  type DragEndEvent,
} from '@dnd-kit/core';
import { useTasks } from '../../hooks/useTasks';
import { TaskCard } from '../task/TaskCard/TaskCard';
import type { Task } from '../../types/task';

interface DndWrapperProps {
  children: ReactNode;
}

export function DndWrapper({ children }: DndWrapperProps) {
  const { rescheduleTask } = useTasks();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const pointerSensor = useSensor(PointerSensor, {
    activationConstraint: { distance: 8 },
  });

  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: { delay: 250, tolerance: 5 },
  });

  const sensors = useSensors(pointerSensor, touchSensor);

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const task = event.active.data.current?.task as Task | undefined;
      if (task) setActiveTask(task);
    },
    []
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveTask(null);
      const { active, over } = event;
      if (!over) return;

      const overId = String(over.id);
      // Drop on a calendar cell
      if (overId.startsWith('cell-')) {
        const newDate = over.data.current?.date as string;
        if (newDate) {
          rescheduleTask(String(active.id), newDate);
        }
      }
    },
    [rescheduleTask]
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={pointerWithin}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {children}
      <DragOverlay dropAnimation={null}>
        {activeTask && <TaskCard task={activeTask} compact />}
      </DragOverlay>
    </DndContext>
  );
}
