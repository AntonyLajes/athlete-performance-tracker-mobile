import React from 'react';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { ScrollView } from 'react-native';
import { useDashboard } from '@/src/lib/hooks/usePerformance';

interface MetricCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, subtitle }) => (
  <Box className="bg-white my-0.5 rounded-xl p-5 shadow-sm border border-gray-100 w-44 flex-shrink-0 mr-3">
    <Text className="text-sm text-gray-500 mb-2 font-medium">{title}</Text>
    <Text className="text-3xl font-bold text-gray-900 mb-1">{value}</Text>
    {subtitle && <Text className="text-xs text-gray-400">{subtitle}</Text>}
  </Box>
);

export const PerformanceDashboard: React.FC = () => {
  const { data, isLoading, error } = useDashboard();
  const metrics = data?.performance_metrics;

  if (isLoading) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Performance Overview</Text>
        <Box className="flex-row items-center justify-center py-8">
          <Text className="text-gray-500">Loading metrics...</Text>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Performance Overview</Text>
        <Box className="bg-red-50 rounded-lg p-4">
          <Text className="text-red-600">Error loading metrics: {error.detail}</Text>
        </Box>
      </Box>
    );
  }

  if (!metrics) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Performance Overview</Text>
        <Box className="bg-gray-50 rounded-lg p-6 items-center">
          <Text className="text-gray-600">No metrics available</Text>
        </Box>
      </Box>
    );
  }

  const formatDuration = (minutes: number) => {
    if (!minutes || isNaN(minutes)) return '0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  return (
    <Box className="py-4">
      <Text className="text-lg font-semibold mb-4 text-gray-800">Performance Overview</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 4 }}
      >
        <Box className="flex-row">
          <MetricCard
            title="Total Workouts"
            value={metrics.total_workouts || 0}
            subtitle="workouts completed"
          />

          <MetricCard
            title="Total Duration"
            value={formatDuration(metrics.total_duration)}
            subtitle="time spent training"
          />

          <MetricCard
            title="Current Streak"
            value={metrics.current_streak || 0}
            subtitle="days in a row"
          />

          <MetricCard
            title="Active Goals"
            value={metrics.active_goals || 0}
            subtitle="goals in progress"
          />
        </Box>
      </ScrollView>
    </Box>
  );
};
