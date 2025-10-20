import { api } from '../client';

export interface WorkoutDetail {
  sport: string;
  date: string;
  duration: number;
  notes: string;
  id: string;
  user_id: string;
  created_at: string;
  metrics: {
    metric_type: string;
    value: number | string;
    unit: string;
  }[];
}

export interface CreateWorkoutRequest {
  sport: string;
  date: string;
  duration: number;
  notes: string;
  metrics: {
    metric_type: string;
    value: number | string;
    unit: string;
  }[];
}

export interface CreateWorkoutResponse {
  id: string;
  sport: string;
  date: string;
  duration: number;
  notes: string;
  user_id: string;
  created_at: string;
  metrics: {
    metric_type: string;
    value: number | string;
    unit: string;
  }[];
}

export const workoutService = {
  getWorkoutById: async (id: string): Promise<WorkoutDetail> => {
    return api.get<WorkoutDetail>(`/workouts/${id}`);
  },

  createWorkout: async (data: CreateWorkoutRequest): Promise<CreateWorkoutResponse> => {
    return api.post<CreateWorkoutResponse>('/workouts', data);
  },
};
