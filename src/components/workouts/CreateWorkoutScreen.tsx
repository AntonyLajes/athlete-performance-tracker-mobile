import React, { useState } from 'react';
import { Alert, TouchableOpacity, TextInput as RNTextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useCreateWorkout } from '../../lib/hooks/useWorkout';
import { CreateWorkoutRequest } from '../../lib/api/services/workout.service';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { FormProvider, useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  createWorkoutSchema,
  CreateWorkoutSchema,
} from '@/src/schemas/workout/create-workout.schema';
import TextInput from '../../../components/form/text-input';
import Select from '../../../components/form/select';
import { VStack } from '../../../components/ui/vstack';
import { Box } from '../../../components/ui/box';
import { Text } from '../../../components/ui/text';
import { ScrollView } from 'react-native';
import { HStack } from '../../../components/ui/hstack';
import { Button } from '../../../components/button';

const SPORTS = [
  { label: '🏃‍♂️ Running', value: 'running' },
  { label: '🚴‍♂️ Cycling', value: 'cycling' },
  { label: '🏊‍♂️ Swimming', value: 'swimming' },
  { label: '🏋️‍♂️ Weightlifting', value: 'weightlifting' },
  { label: '🧘‍♀️ Yoga', value: 'yoga' },
  { label: '🏀 Basketball', value: 'basketball' },
  { label: '⚽ Football', value: 'football' },
  { label: '🎾 Tennis', value: 'tennis' },
];

const METRIC_TYPES = [
  'distance',
  'time',
  'reps',
  'sets',
  'weight',
  'goal',
  'calories',
  'heart_rate',
];

const UNITS = {
  distance: ['km', 'm', 'miles'],
  time: ['min', 'sec', 'h'],
  reps: ['reps', 'times'],
  sets: ['sets'],
  weight: ['kg', 'lbs'],
  goal: ['un', 'goals'],
  calories: ['cal'],
  heart_rate: ['bpm'],
};

export const CreateWorkoutScreen: React.FC = () => {
  const router = useRouter();
  const { mutate: createWorkout, isPending } = useCreateWorkout();

  const [selectedDate, setSelectedDate] = useState(new Date());

  const methods = useForm<CreateWorkoutSchema>({
    resolver: zodResolver(createWorkoutSchema),
    defaultValues: {
      sport: '',
      date: (() => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      })(),
      duration: 0,
      notes: '',
      metrics: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: methods.control,
    name: 'metrics',
  });

  const [newMetric, setNewMetric] = useState({
    metric_type: '',
    value: '',
    unit: '',
  });

  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (selectedDate) {
      setSelectedDate(selectedDate);
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      const dateString = `${year}-${month}-${day}`;
      methods.setValue('date', dateString);
    }
  };

  const addMetric = () => {
    if (newMetric.metric_type && newMetric.value && newMetric.unit) {
      append({
        metric_type: newMetric.metric_type,
        value: isNaN(Number(newMetric.value)) ? newMetric.value : Number(newMetric.value),
        unit: newMetric.unit,
      });
      setNewMetric({ metric_type: '', value: '', unit: '' });
    }
  };

  const onSubmit = (data: CreateWorkoutSchema) => {
    const workoutData: CreateWorkoutRequest = {
      sport: data.sport,
      date: data.date,
      duration: data.duration,
      notes: data.notes || '',
      metrics: data.metrics,
    };

    createWorkout(workoutData, {
      onSuccess: () => {
        Alert.alert('Success', 'Workout created successfully!', [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]);
      },
      onError: (error) => {
        Alert.alert('Error', error.detail || 'Failed to create workout');
      },
    });
  };

  return (
    <FormProvider {...methods}>
      <Box className="flex-1 bg-background-50">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Sport Selection */}
          <Box className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
            <Text className="text-lg font-semibold text-typography-900 mb-4">🏃‍♂️ Sport *</Text>
            <Select name="sport" options={SPORTS} placeholder="Select a sport" />
          </Box>
          {/* Date and Duration */}
          <Box className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
            <Text className="text-lg font-semibold text-typography-900 mb-4">📅 Details *</Text>

            <VStack className="gap-4">
              <VStack className="gap-2">
                <Text className="text-sm text-typography-600 font-medium">Date</Text>
                <Box className="bg-background-50 rounded-xl py-3">
                  <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                    maximumDate={new Date()}
                  />
                </Box>
              </VStack>

              <VStack className="gap-2">
                <TextInput
                  name="duration"
                  label="Duration (minutes) *"
                  placeholder="60"
                  keyboardType="numeric"
                  parseAsNumber={true}
                />
              </VStack>
            </VStack>
          </Box>
          {/* Notes */}
          <Box className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
            <Text className="text-lg font-semibold text-typography-900 mb-4">📝 Notes</Text>
            <TextInput name="notes" placeholder="Add notes about your workout..." />
          </Box>
          {/* Metrics */}
          <Box className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
            <Text className="text-lg font-semibold text-typography-900 mb-4">📊 Metrics</Text>

            <VStack className="gap-4">
              <Text className="text-sm text-typography-600 font-medium">Add Metric</Text>

              {/* Type Selection */}
              <VStack className="gap-2">
                <Text className="text-xs text-typography-600 font-medium">Type</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <HStack className="gap-2">
                    {METRIC_TYPES.map((type) => (
                      <TouchableOpacity
                        key={type}
                        onPress={() =>
                          setNewMetric((prev) => ({ ...prev, metric_type: type, unit: '' }))
                        }
                        className={`px-3 py-2 rounded-lg ${
                          newMetric.metric_type === type ? 'bg-primary-500' : 'bg-background-100'
                        }`}
                      >
                        <Text
                          className={`text-xs font-medium ${
                            newMetric.metric_type === type ? 'text-white' : 'text-typography-600'
                          }`}
                        >
                          {type}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </HStack>
                </ScrollView>
              </VStack>

              {/* Value and Unit */}
              <HStack className="gap-2">
                <VStack className="flex-1 gap-2">
                  <Text className="text-xs text-typography-600 font-medium">Value</Text>
                  <Box className="bg-background-50 rounded-lg px-3 py-2 border border-border-200">
                    <RNTextInput
                      value={newMetric.value}
                      onChangeText={(value: string) => setNewMetric((prev) => ({ ...prev, value }))}
                      placeholder="3.5"
                      className="text-sm text-typography-700"
                      keyboardType="numeric"
                    />
                  </Box>
                </VStack>
                <VStack className="flex-1 gap-2">
                  <Text className="text-xs text-typography-600 font-medium">Unit</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <HStack className="gap-2">
                      {newMetric.metric_type &&
                        UNITS[newMetric.metric_type as keyof typeof UNITS]?.map((unit) => (
                          <TouchableOpacity
                            key={unit}
                            onPress={() => setNewMetric((prev) => ({ ...prev, unit }))}
                            className={`px-3 py-2 rounded-lg ${
                              newMetric.unit === unit ? 'bg-primary-500' : 'bg-background-100'
                            }`}
                          >
                            <Text
                              className={`text-xs font-medium ${
                                newMetric.unit === unit ? 'text-white' : 'text-typography-600'
                              }`}
                            >
                              {unit}
                            </Text>
                          </TouchableOpacity>
                        ))}
                    </HStack>
                  </ScrollView>
                </VStack>
              </HStack>

              <TouchableOpacity
                onPress={addMetric}
                className="bg-success-500 px-4 py-3 rounded-lg items-center"
              >
                <Text className="text-white font-semibold">Add Metric</Text>
              </TouchableOpacity>

              {/* Added Metrics */}
              {fields.length > 0 && (
                <VStack className="gap-2">
                  <Text className="text-sm text-typography-600 font-medium">Added Metrics</Text>
                  <VStack className="gap-2">
                    {fields.map((field, index) => (
                      <Box
                        key={field.id}
                        className="bg-background-50 p-3 rounded-lg flex-row justify-between items-center"
                      >
                        <Text className="text-sm text-typography-700">
                          {field.metric_type}: {field.value} {field.unit}
                        </Text>
                        <TouchableOpacity
                          onPress={() => remove(index)}
                          className="bg-error-500 px-3 py-1 rounded"
                        >
                          <Text className="text-white text-xs">Remove</Text>
                        </TouchableOpacity>
                      </Box>
                    ))}
                  </VStack>
                </VStack>
              )}
            </VStack>
          </Box>
          {/* Submit Button */}
          <Button
            onPress={methods.handleSubmit(onSubmit)}
            isDisabled={isPending}
            className={`py-3 rounded-xl shadow-sm ${
              isPending ? 'bg-typography-400' : 'bg-primary-500'
            }`}
            text={isPending ? 'Creating...' : 'Create Workout'}
            size="lg"
          />
        </ScrollView>
      </Box>
    </FormProvider>
  );
};
