import { useAsync } from '../../../shared/hooks/useAsync'
import { loadDashboard } from '../api/dashboardApi'
export const useDashboardData = () => useAsync(loadDashboard)
