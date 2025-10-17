import { VStack } from '@/components/ui/vstack';
import { ScrollView } from 'react-native';
import { Box } from '@/components/ui/box';
import WelcomeLeading from '@/components/welcome-leading';
import { PerformanceDashboard } from '../../components/dashboard/PerformanceCard';
import { RecentWorkoutsDashboard } from '../../components/dashboard/RecentWorkouts';
import { ActiveGoalsDashboard } from '../../components/dashboard/ActiveGoals';
import { WorkoutTrendsDashboard } from '../../components/dashboard/WorkoutTrends';

export default function Index() {
  return (
    <VStack className="flex-1">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <Box className="flex-1 p-4 gap-4">
          <WelcomeLeading />
          <PerformanceDashboard />
          <WorkoutTrendsDashboard />
          <RecentWorkoutsDashboard />
        </Box>
      </ScrollView>
    </VStack>
  );
}
