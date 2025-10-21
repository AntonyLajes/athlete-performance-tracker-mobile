import { api } from '../client';
import { Insight, GenerateInsightRequest } from '../../../contracts/entities/insight.entity';

export const insightService = {
  getInsights: async (): Promise<Insight[]> => {
    return api.get<Insight[]>('/insights');
  },

  getInsight: async (insightId: string): Promise<Insight> => {
    return api.get<Insight>(`/insights/${insightId}`);
  },

  deleteInsight: async (insightId: string): Promise<void> => {
    return api.delete<void>(`/insights/${insightId}`);
  },

  generatePerformanceInsight: async (): Promise<Insight> => {
    return api.post<Insight>('/insights/generate/performance');
  },

  generateRecommendation: async (): Promise<Insight> => {
    return api.post<Insight>('/insights/generate/recommendation');
  },

  generateGoalProgressInsight: async (goalId: string): Promise<Insight> => {
    return api.post<Insight>(`/insights/generate/goal-progress/${goalId}`);
  },

  generateRecoveryRecommendation: async (): Promise<Insight> => {
    return api.post<Insight>('/insights/generate/recovery');
  },
};
