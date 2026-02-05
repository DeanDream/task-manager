import { ListTodo } from 'lucide-react';
import { ViewSwitcher } from '../../common/ViewSwitcher/ViewSwitcher';
import { DateNavigator } from '../../common/DateNavigator/DateNavigator';
import { ThemeToggle } from '../../common/ThemeToggle/ThemeToggle';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <ListTodo size={22} />
          <span className={styles.title}>任務管理器</span>
        </div>
        <DateNavigator />
      </div>
      <div className={styles.right}>
        <ViewSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
