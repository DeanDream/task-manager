import { createContext, useCallback, useState, type ReactNode } from 'react';
import type { CategoryId } from '../types/task';
import type { ViewMode } from '../types/calendar';

interface FilterContextValue {
  activeCategories: Set<CategoryId>;
  selectCategory: (id: CategoryId) => void;
  showAllCategories: () => void;
  isAllSelected: boolean;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  currentDate: Date;
  setCurrentDate: (date: Date) => void;
}

export const FilterContext = createContext<FilterContextValue | null>(null);

const ALL_CATEGORIES = new Set<CategoryId>(['work', 'personal', 'learning']);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [activeCategories, setActiveCategories] = useState<Set<CategoryId>>(
    new Set(ALL_CATEGORIES)
  );
  const [viewMode, setViewMode] = useState<ViewMode>('daily');
  const [currentDate, setCurrentDate] = useState<Date>(new Date());

  const isAllSelected = activeCategories.size === 3;

  // 點擊類組 = 只顯示該類組
  const selectCategory = useCallback((id: CategoryId) => {
    setActiveCategories(new Set([id]));
  }, []);

  // 點擊「全部」= 顯示所有類組
  const showAllCategories = useCallback(() => {
    setActiveCategories(new Set(ALL_CATEGORIES));
  }, []);

  return (
    <FilterContext.Provider
      value={{
        activeCategories,
        selectCategory,
        showAllCategories,
        isAllSelected,
        viewMode,
        setViewMode,
        currentDate,
        setCurrentDate,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}
