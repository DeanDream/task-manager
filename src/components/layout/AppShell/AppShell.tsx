import type { ReactNode } from 'react';
import { Header } from '../Header/Header';
import styles from './AppShell.module.css';

interface AppShellProps {
  main: ReactNode;
  sidebar: ReactNode;
}

export function AppShell({ main, sidebar }: AppShellProps) {
  return (
    <div className={styles.shell}>
      <Header />
      <div className={styles.body}>
        <main className={styles.main}>{main}</main>
        <aside className={styles.sidebar}>{sidebar}</aside>
      </div>
    </div>
  );
}
