export interface PerformanceMetrics {
  total_workouts: number;
  total_duration: number;
  current_streak: number;
  active_goals: number;
}

export interface Workout {
  id: string;
  sport: string;
  date: string;
  duration: number;
  notes: string;
  user_id: string;
  created_at: string;
  metrics: any[];
}

export interface ActiveGoal {
  id: string;
  title: string;
  target_value: string;
  target_date: string;
  user_id: string;
  status: string;
  created_at: string;
}

export interface WorkoutTrend {
  date: string;
  count: number;
  total_duration: number;
}

export interface DashboardResponse {
  performance_metrics: PerformanceMetrics;
  recent_workouts: Workout[];
  active_goals: ActiveGoal[];
  recent_insights: any[];
  workout_trends: WorkoutTrend[];
}
