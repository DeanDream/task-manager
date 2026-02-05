import {
  format,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  addDays,
  addWeeks,
  addMonths,
  subDays,
  subWeeks,
  subMonths,
  isToday,
  isSameDay,
  isSameMonth,
  getDay,
} from 'date-fns';
import { zhTW } from 'date-fns/locale';

// ── Format Helpers ───────────────────────────

export function formatDate(date: Date, pattern: string = 'yyyy-MM-dd'): string {
  return format(date, pattern, { locale: zhTW });
}

export function toDateString(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function formatDisplayDate(date: Date): string {
  return format(date, 'M月d日 EEEE', { locale: zhTW });
}

export function formatMonthYear(date: Date): string {
  return format(date, 'yyyy年 M月', { locale: zhTW });
}

export function formatWeekRange(date: Date): string {
  const start = startOfWeek(date, { weekStartsOn: 1 });
  const end = endOfWeek(date, { weekStartsOn: 1 });
  return `${format(start, 'M/d')} — ${format(end, 'M/d')}`;
}

// ── Week Helpers ─────────────────────────────

export function getWeekDays(date: Date): Date[] {
  const start = startOfWeek(date, { weekStartsOn: 1 });
  const end = endOfWeek(date, { weekStartsOn: 1 });
  return eachDayOfInterval({ start, end });
}

export const WEEKDAY_LABELS = ['一', '二', '三', '四', '五', '六', '日'];

// ── Month Helpers ────────────────────────────

export function getMonthCalendarDays(date: Date): Date[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
}

// ── Navigation ───────────────────────────────

export { addDays, addWeeks, addMonths, subDays, subWeeks, subMonths };

// ── Comparison ───────────────────────────────

export { isToday, isSameDay, isSameMonth, getDay };
