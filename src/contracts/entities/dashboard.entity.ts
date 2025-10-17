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

export interface DashboardResponse {
  performance_metrics: PerformanceMetrics;
  recent_workouts: Workout[];
  active_goals: any[];
  recent_insights: any[];
  workout_trends: any[];
}
