import type { CategoryConfig, CategoryId } from '../types/task';
import type { PomodoroSettings } from '../types/pomodoro';

// ── Category Definitions ─────────────────────

export const CATEGORIES: Record<CategoryId, CategoryConfig> = {
  work: {
    id: 'work',
    label: '工作區',
    emoji: '🏢',
    colorVar: 'var(--color-work)',
    bgVar: 'var(--color-work-bg)',
  },
  personal: {
    id: 'personal',
    label: '私人代辦',
    emoji: '🏠',
    colorVar: 'var(--color-personal)',
    bgVar: 'var(--color-personal-bg)',
  },
  learning: {
    id: 'learning',
    label: '學習計畫',
    emoji: '📚',
    colorVar: 'var(--color-learning)',
    bgVar: 'var(--color-learning-bg)',
  },
};

export const CATEGORY_LIST: CategoryConfig[] = Object.values(CATEGORIES);

// ── Pomodoro Defaults ────────────────────────

export const DEFAULT_POMODORO_SETTINGS: PomodoroSettings = {
  workMinutes: 25,
  breakMinutes: 5,
  longBreakMinutes: 15,
  longBreakInterval: 4,
};

// ── LocalStorage Keys ────────────────────────

export const STORAGE_KEYS = {
  TASKS: 'taskmanager_tasks',
  POMODORO_SETTINGS: 'taskmanager_pomodoro_settings',
  POMODORO_SESSIONS: 'taskmanager_pomodoro_sessions',
  THEME: 'taskmanager_theme',
  VERSION: 'taskmanager_version',
} as const;

export const CURRENT_VERSION = 1;
