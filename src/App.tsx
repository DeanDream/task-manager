import { ThemeProvider } from './context/ThemeContext';
import { TaskProvider } from './context/TaskContext';
import { PomodoroProvider } from './context/PomodoroContext';
import { FilterProvider } from './context/FilterContext';
import { AppShell } from './components/layout/AppShell/AppShell';
import { DndWrapper } from './components/layout/DndWrapper';
import { MainContent } from './components/layout/MainContent';
import { SidebarContent } from './components/layout/SidebarContent';

export default function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <PomodoroProvider>
          <FilterProvider>
            <DndWrapper>
              <AppShell
                main={<MainContent />}
                sidebar={<SidebarContent />}
              />
            </DndWrapper>
          </FilterProvider>
        </PomodoroProvider>
      </TaskProvider>
    </ThemeProvider>
  );
}
