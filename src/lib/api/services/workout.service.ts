import { api } from '../client';

export interface WorkoutDetail {
  sport: string;
  date: string;
  duration: number;
  notes: string;
  id: string;
  user_id: string;
  created_at: string;
  metrics: any[];
}

export const workoutService = {
  getWorkoutById: async (id: string): Promise<WorkoutDetail> => {
    return api.get<WorkoutDetail>(`/workouts/${id}`);
  },
};
