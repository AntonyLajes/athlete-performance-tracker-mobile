export interface Insight {
  id: string;
  user_id: string;
  content: string;
  insight_type: 'performance' | 'recommendation' | 'goal-progress' | 'recovery';
  created_at: string;
}

export interface GenerateInsightRequest {
  // Para performance e recommendation não precisa de parâmetros adicionais
  // Para goal-progress precisa do goal_id
  goal_id?: string;
}
