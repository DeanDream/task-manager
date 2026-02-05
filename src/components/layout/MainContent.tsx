import { useFilter } from '../../hooks/useFilter';
import { usePomodoro } from '../../hooks/usePomodoro';
import { DailyView } from '../calendar/DailyView/DailyView';
import { WeeklyView } from '../calendar/WeeklyView/WeeklyView';
import { MonthlyView } from '../calendar/MonthlyView/MonthlyView';

export function MainContent() {
  const { viewMode } = useFilter();
  const { bindTask } = usePomodoro();

  switch (viewMode) {
    case 'daily':
      return <DailyView onBindPomodoro={bindTask} />;
    case 'weekly':
      return <WeeklyView />;
    case 'monthly':
      return <MonthlyView />;
  }
}
