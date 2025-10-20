import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  workoutService,
  CreateWorkoutRequest,
  CreateWorkoutResponse,
} from '../api/services/workout.service';
import { WorkoutDetail } from '../api/services/workout.service';
import { ApiError } from '@/src/contracts/entities/api-error.entity';

export const useWorkout = (id: string) => {
  return useQuery<WorkoutDetail, ApiError>({
    queryKey: ['workout', id],
    queryFn: () => workoutService.getWorkoutById(id),
    enabled: !!id,
  });
};

export const useCreateWorkout = () => {
  const queryClient = useQueryClient();

  return useMutation<CreateWorkoutResponse, ApiError, CreateWorkoutRequest>({
    mutationFn: workoutService.createWorkout,
    onSuccess: () => {
      // Invalidate dashboard queries to refresh the workout list
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      queryClient.invalidateQueries({ queryKey: ['workouts'] });
    },
  });
};
