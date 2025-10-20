import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { useDashboard } from '../../lib/hooks/usePerformance';
import { Workout } from '../../contracts/entities/dashboard.entity';

export const WorkoutList: React.FC = () => {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useDashboard();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState<string | null>(null);

  const workouts = data?.recent_workouts || [];

  // Filter workouts based on search and sport
  const filteredWorkouts = workouts.filter((workout) => {
    const matchesSearch =
      workout.sport.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workout.notes.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSport = !selectedSport || workout.sport === selectedSport;
    return matchesSearch && matchesSport;
  });

  // Get unique sports for filter
  const sports = Array.from(new Set(workouts.map((w) => w.sport)));

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, color: '#6b7280' }}>Loading workouts...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, color: '#ef4444' }}>
          Error loading workouts: {error.detail}
        </Text>
        <TouchableOpacity
          onPress={() => refetch()}
          style={{
            backgroundColor: '#3b82f6',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 8,
            marginTop: 12,
          }}
        >
          <Text style={{ color: 'white', fontWeight: '600' }}>Try again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleWorkoutPress = (workoutId: string) => {
    router.push(`/workout/${workoutId}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: 'white',
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: '#e5e7eb',
        }}
      >
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1f2937', marginBottom: 16 }}>
          My Workouts
        </Text>

        {/* Search Bar */}
        <View style={{ marginBottom: 12 }}>
          <TextInput
            style={{
              backgroundColor: '#f3f4f6',
              borderRadius: 8,
              paddingHorizontal: 12,
              paddingVertical: 10,
              fontSize: 16,
              borderWidth: 1,
              borderColor: '#d1d5db',
            }}
            placeholder="Search by sport or notes..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#9ca3af"
          />
        </View>

        {/* Sport Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 8 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TouchableOpacity
              onPress={() => setSelectedSport(null)}
              style={{
                backgroundColor: selectedSport === null ? '#3b82f6' : '#f3f4f6',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 16,
              }}
            >
              <Text
                style={{
                  color: selectedSport === null ? 'white' : '#6b7280',
                  fontWeight: '500',
                  fontSize: 14,
                }}
              >
                All
              </Text>
            </TouchableOpacity>
            {sports.map((sport) => (
              <TouchableOpacity
                key={sport}
                onPress={() => setSelectedSport(sport)}
                style={{
                  backgroundColor: selectedSport === sport ? '#3b82f6' : '#f3f4f6',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 16,
                }}
              >
                <Text
                  style={{
                    color: selectedSport === sport ? 'white' : '#6b7280',
                    fontWeight: '500',
                    fontSize: 14,
                  }}
                >
                  {sport}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Workouts List */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16 }}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} />}
      >
        {filteredWorkouts.length === 0 ? (
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: 12,
              padding: 32,
              alignItems: 'center',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 2,
              elevation: 1,
            }}
          >
            <Text style={{ fontSize: 48, marginBottom: 16 }}>🏃‍♂️</Text>
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#1f2937', marginBottom: 8 }}>
              No workouts found
            </Text>
            <Text style={{ fontSize: 14, color: '#6b7280', textAlign: 'center' }}>
              {searchQuery || selectedSport
                ? 'Try adjusting your search filters'
                : 'Start your first workout!'}
            </Text>
          </View>
        ) : (
          <View style={{ gap: 12 }}>
            {filteredWorkouts.map((workout) => (
              <WorkoutCard
                key={workout.id}
                workout={workout}
                onPress={() => handleWorkoutPress(workout.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        onPress={() => router.push('/create-workout')}
        style={{
          position: 'absolute',
          bottom: 20,
          right: 20,
          backgroundColor: '#3b82f6',
          width: 56,
          height: 56,
          borderRadius: 28,
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold' }}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

interface WorkoutCardProps {
  workout: Workout;
  onPress: () => void;
}

const WorkoutCard: React.FC<WorkoutCardProps> = ({ workout, onPress }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDuration = (minutes: number) => {
    if (!minutes || isNaN(minutes)) return '0m';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getSportIcon = (sport: string) => {
    const icons: { [key: string]: string } = {
      running: '🏃‍♂️',
      cycling: '🚴‍♂️',
      swimming: '🏊‍♂️',
      weightlifting: '🏋️‍♂️',
      yoga: '🧘‍♀️',
      basketball: '🏀',
      football: '⚽',
      tennis: '🎾',
    };
    return icons[sport.toLowerCase()] || '💪';
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        marginVertical: 4,
      }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ fontSize: 24, marginRight: 12 }}>{getSportIcon(workout.sport)}</Text>
          <View>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
                color: '#1f2937',
                textTransform: 'capitalize',
              }}
            >
              {workout.sport}
            </Text>
            <Text style={{ fontSize: 14, color: '#6b7280' }}>
              {formatDate(workout.date)} às {formatTime(workout.created_at)}
            </Text>
          </View>
        </View>
        <View
          style={{
            backgroundColor: '#10b981',
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: 'white', fontSize: 12, fontWeight: '600' }}>Completed</Text>
        </View>
      </View>

      {/* Duration */}
      <View style={{ marginBottom: 12 }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#1f2937' }}>
          {formatDuration(workout.duration)}
        </Text>
        <Text style={{ fontSize: 14, color: '#6b7280' }}>Duration</Text>
      </View>

      {/* Notes */}
      {workout.notes && (
        <View style={{ marginBottom: 12 }}>
          <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 4 }}>Notes:</Text>
          <View style={{ backgroundColor: '#f9fafb', padding: 12, borderRadius: 8 }}>
            <Text style={{ fontSize: 14, color: '#374151', fontStyle: 'italic' }}>
              &quot;{workout.notes}&quot;
            </Text>
          </View>
        </View>
      )}

      {/* Metrics */}
      {workout.metrics && workout.metrics.length > 0 && (
        <View>
          <Text style={{ fontSize: 14, color: '#6b7280', marginBottom: 8 }}>Metrics:</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {workout.metrics.map((metric, index) => {
              // Handle different metric types
              let displayValue = '';
              if (typeof metric === 'object' && metric !== null) {
                // Extract meaningful values from metric object
                const metricType = metric.metric_type || metric.type || 'metric';
                const value = metric.value || metric.amount || 'N/A';
                const unit = metric.unit || metric.measurement || '';

                displayValue = `${metricType}: ${value}${unit ? ` ${unit}` : ''}`;
              } else {
                displayValue = String(metric);
              }

              return (
                <View
                  key={index}
                  style={{
                    backgroundColor: '#eff6ff',
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    borderRadius: 6,
                  }}
                >
                  <Text style={{ fontSize: 12, color: '#1e40af' }}>{displayValue}</Text>
                </View>
              );
            })}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};
