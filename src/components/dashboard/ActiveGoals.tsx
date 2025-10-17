import React from 'react';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { ScrollView } from 'react-native';
import { useDashboard } from '@/src/lib/hooks/usePerformance';
import { ActiveGoal } from '@/src/contracts/entities/dashboard.entity';

interface GoalCardProps {
  goal: ActiveGoal;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'paused':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return '🎯';
      case 'completed':
        return '✅';
      case 'paused':
        return '⏸️';
      default:
        return '📋';
    }
  };

  return (
    <Box className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 w-80 flex-shrink-0 mr-4">
      <Box className="flex-row items-center justify-between mb-4">
        <Box className="flex-row items-center">
          <Text className="text-2xl mr-3">{getStatusIcon(goal.status)}</Text>
          <Text className="text-lg font-semibold text-gray-800">{goal.title}</Text>
        </Box>
        <Box className={`rounded-full px-3 py-1 ${getStatusColor(goal.status)}`}>
          <Text className="text-xs font-medium capitalize">{goal.status}</Text>
        </Box>
      </Box>

      <Box className="mb-4">
        <Text className="text-2xl font-bold text-gray-900 mb-1">{goal.target_value}</Text>
        <Text className="text-sm text-gray-500">Target Value</Text>
      </Box>

      <Box className="mb-4">
        <Text className="text-sm text-gray-600 mb-1">Target Date</Text>
        <Text className="text-base font-medium text-gray-800">{formatDate(goal.target_date)}</Text>
      </Box>

      <Box className="flex-row items-center justify-between">
        <Text className="text-xs text-gray-400">Created {formatDate(goal.created_at)}</Text>
        <Box className="bg-gray-50 rounded-lg px-3 py-1">
          <Text className="text-xs text-gray-600 font-medium">Active Goal</Text>
        </Box>
      </Box>
    </Box>
  );
};

export const ActiveGoalsDashboard: React.FC = () => {
  const { data, isLoading, error } = useDashboard();
  const goals = data?.active_goals;

  if (isLoading) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Active Goals</Text>
        <Box className="flex-row items-center justify-center py-8">
          <Text className="text-gray-500">Loading goals...</Text>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Active Goals</Text>
        <Box className="bg-red-50 rounded-lg p-4">
          <Text className="text-red-600">Error loading goals: {error.detail}</Text>
        </Box>
      </Box>
    );
  }

  if (!goals || goals.length === 0) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Active Goals</Text>
        <Box className="bg-gray-50 rounded-lg p-6 items-center">
          <Text className="text-4xl mb-2">🎯</Text>
          <Text className="text-gray-600 text-center">
            No active goals found.{'\n'}
            Set your first goal to get started!
          </Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box className="py-4">
      <Text className="text-lg font-semibold mb-4 text-gray-800">Active Goals</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 4 }}
      >
        <Box className="flex-row">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </Box>
      </ScrollView>
    </Box>
  );
};
