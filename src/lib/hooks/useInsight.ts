import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { insightService } from '../api/services/insight.service';
import { Insight } from '../../contracts/entities/insight.entity';

export const useInsights = () => {
  return useQuery<Insight[]>({
    queryKey: ['insights'],
    queryFn: insightService.getInsights,
  });
};

export const useInsight = (insightId: string) => {
  return useQuery<Insight>({
    queryKey: ['insight', insightId],
    queryFn: () => insightService.getInsight(insightId),
    enabled: !!insightId,
  });
};

export const useDeleteInsight = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: insightService.deleteInsight,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insights'] });
    },
  });
};

export const useGeneratePerformanceInsight = () => {
  const queryClient = useQueryClient();

  return useMutation<Insight, Error, void>({
    mutationFn: insightService.generatePerformanceInsight,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insights'] });
    },
  });
};

export const useGenerateRecommendation = () => {
  const queryClient = useQueryClient();

  return useMutation<Insight, Error, void>({
    mutationFn: insightService.generateRecommendation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insights'] });
    },
  });
};

export const useGenerateRecoveryRecommendation = () => {
  const queryClient = useQueryClient();

  return useMutation<Insight, Error, void>({
    mutationFn: insightService.generateRecoveryRecommendation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insights'] });
    },
  });
};
