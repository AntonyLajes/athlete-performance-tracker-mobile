import { z } from 'zod';

export const createWorkoutSchema = z.object({
  sport: z.string({ error: 'Sport is required' }).min(1, { message: 'Sport is required' }),
  date: z.string({ error: 'Date is required' }).min(1, { message: 'Date is required' }),
  duration: z
    .number({ error: 'Duration is required' })
    .min(1, { message: 'Duration must be at least 1 minute' }),
  notes: z.string().optional(),
  metrics: z.array(
    z.object({
      metric_type: z
        .string({ error: 'Metric type is required' })
        .min(1, { message: 'Metric type is required' }),
      value: z.union([z.number(), z.string()], { error: 'Value is required' }),
      unit: z.string({ error: 'Unit is required' }).min(1, { message: 'Unit is required' }),
    })
  ),
});

export type CreateWorkoutSchema = z.infer<typeof createWorkoutSchema>;
