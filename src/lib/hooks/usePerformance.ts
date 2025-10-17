import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../api/services/performance.service';
import { DashboardResponse } from '@/src/contracts/entities/dashboard.entity';
import { ApiError } from '@/src/contracts/entities/api-error.entity';

// Hook for getting dashboard data
export const useDashboard = () => {
  return useQuery<DashboardResponse, ApiError>({
    queryKey: ['dashboard'],
    queryFn: dashboardService.getDashboard,
  });
};
