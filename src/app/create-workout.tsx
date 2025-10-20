import React from 'react';
import { Stack } from 'expo-router';
import { CreateWorkoutScreen } from '../components/workouts/CreateWorkoutScreen';

export default function CreateWorkoutPage() {
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Create Workout',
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
      <CreateWorkoutScreen />
    </>
  );
}
