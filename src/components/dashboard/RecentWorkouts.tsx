import React from 'react';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { ScrollView } from 'react-native';
import { useDashboard } from '@/src/lib/hooks/usePerformance';
import { Workout } from '@/src/contracts/entities/dashboard.entity';

interface WorkoutCardProps {
  workout: Workout;
}

const WorkoutCard: React.FC<WorkoutCardProps> = ({ workout }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatDuration = (minutes: number) => {
    if (!minutes || isNaN(minutes)) return '0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getSportIcon = (sport: string) => {
    const icons: { [key: string]: string } = {
      running: '🏃‍♂️',
      cycling: '🚴‍♂️',
      swimming: '🏊‍♂️',
      weightlifting: '🏋️‍♂️',
      yoga: '🧘‍♀️',
      basketball: '🏀',
      football: '⚽',
      tennis: '🎾',
    };
    return icons[sport.toLowerCase()] || '💪';
  };

  return (
    <Box className="bg-white py-0.5 rounded-xl p-5 shadow-sm border border-gray-100 w-80 flex-shrink-0 mr-4">
      <Box className="flex-row items-center justify-between mb-4">
        <Box className="flex-row items-center">
          <Text className="text-2xl mr-3">{getSportIcon(workout.sport)}</Text>
          <Text className="text-lg font-semibold text-gray-800 capitalize">{workout.sport}</Text>
        </Box>
        <Text className="text-sm text-gray-500">{formatDate(workout.date)}</Text>
      </Box>

      <Box className="mb-4">
        <Text className="text-3xl font-bold text-gray-900 mb-1">
          {formatDuration(workout.duration)}
        </Text>
        <Text className="text-sm text-gray-500">Duration</Text>
      </Box>

      {workout.notes && (
        <Box className="bg-gray-50 rounded-lg p-3 mb-4">
          <Text className="text-sm text-gray-600 italic">&quot;{workout.notes}&quot;</Text>
        </Box>
      )}

      <Box className="flex-row items-center justify-between">
        <Text className="text-xs text-gray-400">
          {new Date(workout.created_at).toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
        <Box className="bg-green-100 rounded-full px-3 py-1">
          <Text className="text-xs text-green-700 font-medium">Completed</Text>
        </Box>
      </Box>
    </Box>
  );
};

export const RecentWorkoutsDashboard: React.FC = () => {
  const { data, isLoading, error } = useDashboard();
  const workouts = data?.recent_workouts;

  if (isLoading) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Recent Workouts</Text>
        <Box className="flex-row items-center justify-center py-8">
          <Text className="text-gray-500">Loading workouts...</Text>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Recent Workouts</Text>
        <Box className="bg-red-50 rounded-lg p-4">
          <Text className="text-red-600">Error loading workouts: {error.detail}</Text>
        </Box>
      </Box>
    );
  }

  if (!workouts || workouts.length === 0) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Recent Workouts</Text>
        <Box className="bg-gray-50 rounded-lg p-6 items-center">
          <Text className="text-4xl mb-2">🏃‍♂️</Text>
          <Text className="text-gray-600 text-center">
            No workout found.{'\n'}
            Start your first workout!
          </Text>
        </Box>
      </Box>
    );
  }

  return (
    <Box className="py-4">
      <Text className="text-lg font-semibold mb-4 text-gray-800">Recent Workouts</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 4 }}
      >
        <Box className="flex-row">
          {workouts.map((workout) => (
            <WorkoutCard key={workout.id} workout={workout} />
          ))}
        </Box>
      </ScrollView>
    </Box>
  );
};
