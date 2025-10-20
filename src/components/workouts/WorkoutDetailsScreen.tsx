import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useWorkout } from '../../lib/hooks/useWorkout';

interface WorkoutDetailsScreenProps {
  workoutId: string;
}

export const WorkoutDetailsScreen: React.FC<WorkoutDetailsScreenProps> = ({ workoutId }) => {
  const router = useRouter();
  const { data: workout, isLoading, error } = useWorkout(workoutId);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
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

  const getSportColor = (sport: string) => {
    const colors: { [key: string]: string } = {
      running: '#10b981',
      cycling: '#3b82f6',
      swimming: '#06b6d4',
      weightlifting: '#f59e0b',
      yoga: '#8b5cf6',
      basketball: '#ef4444',
      football: '#84cc16',
      tennis: '#f97316',
    };
    return colors[sport.toLowerCase()] || '#6b7280';
  };

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#f9fafb',
        }}
      >
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text style={{ fontSize: 16, color: '#6b7280', marginTop: 16 }}>
          Loading workout details...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#f9fafb',
          padding: 20,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#ef4444', marginBottom: 8 }}>
          Error loading workout
        </Text>
        <Text style={{ fontSize: 14, color: '#6b7280', textAlign: 'center', marginBottom: 16 }}>
          {error.detail}
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            backgroundColor: '#3b82f6',
            paddingHorizontal: 16,
            paddingVertical: 8,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: 'white', fontWeight: '600' }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!workout) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#f9fafb',
        }}
      >
        <Text style={{ fontSize: 16, color: '#6b7280' }}>Workout not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Info Card */}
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
          {/* Sport Header */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 16,
              paddingBottom: 16,
              borderBottomWidth: 1,
              borderBottomColor: '#f1f5f9',
            }}
          >
            <Text style={{ fontSize: 40, marginRight: 12 }}>{getSportIcon(workout.sport)}</Text>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: '#1f2937',
                  textTransform: 'capitalize',
                }}
              >
                {workout.sport}
              </Text>
            </View>
            <View
              style={{
                backgroundColor: getSportColor(workout.sport),
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 16,
              }}
            >
              <Text style={{ color: 'white', fontSize: 12, fontWeight: '600' }}>Completed</Text>
            </View>
          </View>

          {/* Duration and Time Info */}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 12,
                  color: '#64748b',
                  marginBottom: 4,
                  fontWeight: '600',
                  letterSpacing: 0.5,
                }}
              >
                DURATION
              </Text>
              <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1f2937' }}>
                {formatDuration(workout.duration)}
              </Text>
            </View>
            <View style={{ flex: 1, alignItems: 'flex-end' }}>
              <Text
                style={{
                  fontSize: 12,
                  color: '#64748b',
                  marginBottom: 4,
                  fontWeight: '600',
                  letterSpacing: 0.5,
                }}
              >
                STARTED
              </Text>
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#1f2937' }}>
                {formatTime(workout.created_at)}
              </Text>
            </View>
          </View>

          {/* Date */}
          <View
            style={{ backgroundColor: '#f8fafc', padding: 12, borderRadius: 12, marginBottom: 8 }}
          >
            <Text
              style={{
                fontSize: 12,
                color: '#64748b',
                marginBottom: 4,
                fontWeight: '600',
                letterSpacing: 0.5,
              }}
            >
              DATE
            </Text>
            <Text style={{ fontSize: 14, fontWeight: '500', color: '#374151' }}>
              {formatDate(workout.date)}
            </Text>
          </View>
        </View>

        {/* Notes Card */}
        {workout.notes && (
          <View
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
              borderWidth: 1,
              borderColor: '#e2e8f0',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: '#1f2937', marginBottom: 12 }}>
              📝 Notes
            </Text>
            <View
              style={{
                backgroundColor: 'white',
                padding: 16,
                borderRadius: 12,
                borderLeftWidth: 4,
                borderLeftColor: getSportColor(workout.sport),
              }}
            >
              <Text style={{ fontSize: 15, color: '#374151', lineHeight: 24, fontStyle: 'italic' }}>
                &quot;{workout.notes}&quot;
              </Text>
            </View>
          </View>
        )}

        {/* Metrics Card */}
        {workout.metrics && workout.metrics.length > 0 && (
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
            <Text style={{ fontSize: 18, fontWeight: '600', color: '#1f2937', marginBottom: 20 }}>
              📊 Metrics
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16 }}>
              {workout.metrics.map((metric, index) => {
                // Extract meaningful values from metric object
                let displayValue = '';
                let metricType = '';
                let value = '';
                let unit = '';

                if (typeof metric === 'object' && metric !== null) {
                  metricType = metric.metric_type || metric.type || 'Metric';
                  value = metric.value || metric.amount || 'N/A';
                  unit = metric.unit || metric.measurement || '';

                  displayValue = `${value}${unit ? ` ${unit}` : ''}`;
                } else {
                  displayValue = String(metric);
                  metricType = 'Metric';
                }

                return (
                  <View
                    key={index}
                    style={{
                      backgroundColor: '#f8fafc',
                      paddingHorizontal: 20,
                      paddingVertical: 20,
                      borderRadius: 16,
                      borderWidth: 1,
                      borderColor: '#e2e8f0',
                      minWidth: 140,
                      alignItems: 'center',
                      flex: 1,
                      maxWidth: '48%',
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 11,
                        color: '#64748b',
                        fontWeight: '600',
                        marginBottom: 8,
                        letterSpacing: 0.5,
                      }}
                    >
                      {metricType.toUpperCase()}
                    </Text>
                    <Text style={{ fontSize: 20, color: '#1e293b', fontWeight: 'bold' }}>
                      {displayValue}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Workout ID (for debugging) */}
        <View
          style={{
            backgroundColor: '#f1f5f9',
            borderRadius: 12,
            padding: 16,
            borderWidth: 1,
            borderColor: '#e2e8f0',
          }}
        >
          <Text
            style={{
              fontSize: 12,
              color: '#64748b',
              marginBottom: 12,
              fontWeight: '600',
              letterSpacing: 0.5,
            }}
          >
            WORKOUT ID
          </Text>
          <Text style={{ fontSize: 12, color: '#9ca3af', fontFamily: 'monospace', lineHeight: 18 }}>
            {workout.id}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};
