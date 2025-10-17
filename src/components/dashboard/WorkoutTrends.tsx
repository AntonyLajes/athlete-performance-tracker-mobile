import React from 'react';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { ScrollView, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useDashboard } from '@/src/lib/hooks/usePerformance';

const screenWidth = Dimensions.get('window').width;

export const WorkoutTrendsDashboard: React.FC = () => {
  const { data, isLoading, error } = useDashboard();
  const trends = data?.workout_trends;

  if (isLoading) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Workout Trends</Text>
        <Box className="flex-row items-center justify-center py-8">
          <Text className="text-gray-500">Loading trends...</Text>
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Workout Trends</Text>
        <Box className="bg-red-50 rounded-lg p-4">
          <Text className="text-red-600">Error loading trends: {error.detail}</Text>
        </Box>
      </Box>
    );
  }

  if (!trends || trends.length === 0) {
    return (
      <Box className="py-4">
        <Text className="text-lg font-semibold mb-4 text-gray-800">Workout Trends</Text>
        <Box className="bg-gray-50 rounded-lg p-6 items-center">
          <Text className="text-4xl mb-2">📈</Text>
          <Text className="text-gray-600 text-center">
            No workout trends found.{'\n'}
            Start working out to see your progress!
          </Text>
        </Box>
      </Box>
    );
  }

  // Prepare data for the chart - only show workout count for cleaner look
  const chartData = {
    labels: trends.map((trend) => {
      const date = new Date(trend.date);
      return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
    }),
    datasets: [
      {
        data: trends.map((trend) => trend.count),
        color: (opacity = 1) => `rgba(59, 130, 246, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#f8fafc',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(107, 114, 128, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(75, 85, 99, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#3B82F6',
    },
    propsForBackgroundLines: {
      strokeDasharray: '5,5',
      stroke: '#e5e7eb',
    },
  };

  return (
    <Box className="py-4">
      <Text className="text-lg font-semibold mb-4 text-gray-800">Workout Trends</Text>

      <Box className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <LineChart
          data={chartData}
          width={screenWidth - 80}
          height={220}
          chartConfig={chartConfig}
          bezier
          withDots={true}
          withShadow={false}
          withVerticalLabels={true}
          withHorizontalLabels={true}
          style={{
            marginVertical: 8,
            borderRadius: 16,
          }}
        />

        <Box className="flex-row justify-center mt-4">
          <Box className="flex-row items-center">
            <Box className="w-3 h-3 bg-blue-500 rounded-full mr-2" />
            <Text className="text-sm text-gray-600">Workouts per day</Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
