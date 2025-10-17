import { api } from '../client';
import { DashboardResponse } from '@/src/contracts/entities/dashboard.entity';

export const dashboardService = {
  // Get dashboard data
  getDashboard: async (): Promise<DashboardResponse> => {
    return api.get<DashboardResponse>('/dashboard');
  },
};
