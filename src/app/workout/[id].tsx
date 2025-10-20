import React from 'react';
import { useLocalSearchParams, Stack } from 'expo-router';
import { WorkoutDetailsScreen } from '../../components/workouts/WorkoutDetailsScreen';

export default function WorkoutDetailPage() {
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!id) {
    return null;
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Workout Details',
          headerStyle: {
            backgroundColor: '#f9fafb',
          },
          headerTintColor: '#1f2937',
          headerTitleStyle: {
            fontWeight: '600',
            fontSize: 18,
          },
        }}
      />
      <WorkoutDetailsScreen workoutId={id} />
    </>
  );
}
