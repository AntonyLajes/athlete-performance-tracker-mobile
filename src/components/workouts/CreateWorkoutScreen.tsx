import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Alert, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { useCreateWorkout } from '../../lib/hooks/useWorkout';
import { CreateWorkoutRequest } from '../../lib/api/services/workout.service';
import { Select } from '../../../components/select';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';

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

  const [formData, setFormData] = useState<CreateWorkoutRequest>({
    sport: '',
    date: new Date().toISOString().split('T')[0],
    duration: 0,
    notes: '',
    metrics: [],
  });

  const [newMetric, setNewMetric] = useState({
    metric_type: '',
    value: '',
    unit: '',
  });

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleInputChange = (field: keyof CreateWorkoutRequest, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(false); // Sempre fecha o picker
    if (selectedDate) {
      setSelectedDate(selectedDate);
      setFormData((prev) => ({ ...prev, date: selectedDate.toISOString().split('T')[0] }));
    }
  };

  const addMetric = () => {
    if (newMetric.metric_type && newMetric.value && newMetric.unit) {
      setFormData((prev) => ({
        ...prev,
        metrics: [
          ...prev.metrics,
          {
            ...newMetric,
            value: isNaN(Number(newMetric.value)) ? newMetric.value : Number(newMetric.value),
          },
        ],
      }));
      setNewMetric({ metric_type: '', value: '', unit: '' });
    }
  };

  const removeMetric = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      metrics: prev.metrics.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = () => {
    if (!formData.sport || !formData.duration) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    createWorkout(formData, {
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
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Sport Selection */}
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#1f2937', marginBottom: 16 }}>
            🏃‍♂️ Sport *
          </Text>
          <Select
            options={SPORTS}
            placeholder="Select a sport"
            value={formData.sport}
            onValueChange={(value) => handleInputChange('sport', value)}
          />
        </View>

        {/* Date and Duration */}
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#1f2937', marginBottom: 16 }}>
            📅 Details *
          </Text>

          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 8, fontWeight: '500' }}>
              Date
            </Text>
            <TouchableOpacity
              onPress={() => setShowDatePicker(true)}
              style={{
                backgroundColor: '#f8fafc',
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderWidth: 1,
                borderColor: '#e2e8f0',
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 16, color: '#374151' }}>
                {new Date(formData.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
              <Text style={{ fontSize: 16, color: '#6b7280' }}>📅</Text>
            </TouchableOpacity>
          </View>

          <View>
            <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 8, fontWeight: '500' }}>
              Duration (minutes) *
            </Text>
            <TextInput
              style={{
                backgroundColor: '#f8fafc',
                borderRadius: 12,
                paddingHorizontal: 16,
                paddingVertical: 12,
                fontSize: 16,
                borderWidth: 1,
                borderColor: '#e2e8f0',
              }}
              value={formData.duration.toString()}
              onChangeText={(value) => handleInputChange('duration', parseInt(value) || 0)}
              placeholder="60"
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Notes */}
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#1f2937', marginBottom: 16 }}>
            📝 Notes
          </Text>
          <TextInput
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: 12,
              paddingHorizontal: 16,
              paddingVertical: 12,
              fontSize: 16,
              borderWidth: 1,
              borderColor: '#e2e8f0',
              minHeight: 80,
              textAlignVertical: 'top',
            }}
            value={formData.notes}
            onChangeText={(value) => handleInputChange('notes', value)}
            placeholder="Add notes about your workout..."
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Metrics */}
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: '600', color: '#1f2937', marginBottom: 16 }}>
            📊 Metrics
          </Text>

          {/* Add New Metric */}
          <View style={{ marginBottom: 16 }}>
            <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 8, fontWeight: '500' }}>
              Add Metric
            </Text>

            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
              <View style={{ flex: 1 }}>
                <Text
                  style={{ fontSize: 12, color: '#6b7280', marginBottom: 4, fontWeight: '500' }}
                >
                  Type
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    {METRIC_TYPES.map((type) => (
                      <TouchableOpacity
                        key={type}
                        onPress={() =>
                          setNewMetric((prev) => ({ ...prev, metric_type: type, unit: '' }))
                        }
                        style={{
                          backgroundColor: newMetric.metric_type === type ? '#3b82f6' : '#f3f4f6',
                          paddingHorizontal: 12,
                          paddingVertical: 8,
                          borderRadius: 8,
                        }}
                      >
                        <Text
                          style={{
                            color: newMetric.metric_type === type ? 'white' : '#6b7280',
                            fontSize: 12,
                            fontWeight: '500',
                          }}
                        >
                          {type}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
              <View style={{ flex: 1 }}>
                <Text
                  style={{ fontSize: 12, color: '#6b7280', marginBottom: 4, fontWeight: '500' }}
                >
                  Value
                </Text>
                <TextInput
                  style={{
                    backgroundColor: '#f8fafc',
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    fontSize: 14,
                    borderWidth: 1,
                    borderColor: '#e2e8f0',
                  }}
                  value={newMetric.value}
                  onChangeText={(value) => setNewMetric((prev) => ({ ...prev, value }))}
                  placeholder="3.5"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{ fontSize: 12, color: '#6b7280', marginBottom: 4, fontWeight: '500' }}
                >
                  Unit
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    {newMetric.metric_type &&
                      UNITS[newMetric.metric_type as keyof typeof UNITS]?.map((unit) => (
                        <TouchableOpacity
                          key={unit}
                          onPress={() => setNewMetric((prev) => ({ ...prev, unit }))}
                          style={{
                            backgroundColor: newMetric.unit === unit ? '#3b82f6' : '#f3f4f6',
                            paddingHorizontal: 12,
                            paddingVertical: 8,
                            borderRadius: 8,
                          }}
                        >
                          <Text
                            style={{
                              color: newMetric.unit === unit ? 'white' : '#6b7280',
                              fontSize: 12,
                              fontWeight: '500',
                            }}
                          >
                            {unit}
                          </Text>
                        </TouchableOpacity>
                      ))}
                  </View>
                </ScrollView>
              </View>
            </View>

            <TouchableOpacity
              onPress={addMetric}
              style={{
                backgroundColor: '#10b981',
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 8,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: 'white', fontWeight: '600' }}>Add Metric</Text>
            </TouchableOpacity>
          </View>

          {/* Added Metrics */}
          {formData.metrics.length > 0 && (
            <View>
              <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 8, fontWeight: '500' }}>
                Added Metrics
              </Text>
              <View style={{ gap: 8 }}>
                {formData.metrics.map((metric, index) => (
                  <View
                    key={index}
                    style={{
                      backgroundColor: '#f8fafc',
                      padding: 12,
                      borderRadius: 8,
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 14, color: '#374151' }}>
                      {metric.metric_type}: {metric.value} {metric.unit}
                    </Text>
                    <TouchableOpacity
                      onPress={() => removeMetric(index)}
                      style={{
                        backgroundColor: '#ef4444',
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: 6,
                      }}
                    >
                      <Text style={{ color: 'white', fontSize: 12 }}>Remove</Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={isPending}
          style={{
            backgroundColor: isPending ? '#9ca3af' : '#3b82f6',
            paddingVertical: 16,
            borderRadius: 12,
            alignItems: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Text style={{ color: 'white', fontSize: 18, fontWeight: '600' }}>
            {isPending ? 'Creating...' : 'Create Workout'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Date Picker Modal */}
      <Modal
        visible={showDatePicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDatePicker(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: 16,
              padding: 24,
              width: '90%',
              maxWidth: 400,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
                color: '#1f2937',
                marginBottom: 20,
                textAlign: 'center',
              }}
            >
              Select Date
            </Text>

            <DateTimePicker
              value={selectedDate}
              mode="date"
              display="default"
              onChange={handleDateChange}
              maximumDate={new Date()}
              style={{ marginBottom: 20 }}
            />

            <TouchableOpacity
              onPress={() => setShowDatePicker(false)}
              style={{
                backgroundColor: '#6b7280',
                paddingHorizontal: 24,
                paddingVertical: 12,
                borderRadius: 8,
              }}
            >
              <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};
