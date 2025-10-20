import { useQuery } from '@tanstack/react-query';
import { workoutService } from '../api/services/workout.service';
import { WorkoutDetail } from '../api/services/workout.service';
import { ApiError } from '@/src/contracts/entities/api-error.entity';

export const useWorkout = (id: string) => {
  return useQuery<WorkoutDetail, ApiError>({
    queryKey: ['workout', id],
    queryFn: () => workoutService.getWorkoutById(id),
    enabled: !!id,
  });
};
