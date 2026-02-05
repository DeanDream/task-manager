import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../../hooks/useTheme';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={theme === 'light' ? '切換深色模式' : '切換淺色模式'}
      title={theme === 'light' ? '切換深色模式' : '切換淺色模式'}
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
