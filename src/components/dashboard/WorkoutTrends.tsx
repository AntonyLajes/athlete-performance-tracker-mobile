import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useDashboard } from '@/src/lib/hooks/usePerformance';

export const WorkoutTrendsDashboard: React.FC = () => {
  const { data, isLoading, error } = useDashboard();
  const trends = data?.workout_trends;

  if (isLoading) {
    return (
      <View style={{ paddingVertical: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 16, color: '#1f2937' }}>
          Workout Trends
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 32,
          }}
        >
          <Text style={{ color: '#6b7280' }}>Loading trends...</Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ paddingVertical: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 16, color: '#1f2937' }}>
          Workout Trends
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 32,
          }}
        >
          <Text style={{ color: '#ef4444' }}>Error loading trends</Text>
        </View>
      </View>
    );
  }

  if (!trends || trends.length === 0) {
    return (
      <View style={{ paddingVertical: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 16, color: '#1f2937' }}>
          Workout Trends
        </Text>
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 12,
            padding: 24,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.05,
            shadowRadius: 2,
            elevation: 1,
            borderWidth: 1,
            borderColor: '#f3f4f6',
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 32,
            }}
          >
            <Text style={{ color: '#6b7280', textAlign: 'center' }}>
              No workout data available{'\n'}
              Start working out to see your trends!
            </Text>
          </View>
        </View>
      </View>
    );
  }

  // Find max value for scaling
  const maxCount = Math.max(...trends.map((trend) => trend.count));

  return (
    <View style={{ paddingVertical: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 16, color: '#1f2937' }}>
        Workout Trends
      </Text>
      <View
        style={{
          backgroundColor: 'white',
          borderRadius: 12,
          padding: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
          elevation: 1,
          borderWidth: 1,
          borderColor: '#f3f4f6',
        }}
      >
        {/* Always show bar chart */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-end',
              minWidth: Math.max(trends.length * 60, 300),
              paddingHorizontal: 8,
            }}
          >
            {trends.map((trend, index) => {
              const date = new Date(trend.date);
              const height = maxCount > 0 ? (trend.count / maxCount) * 60 : 4;

              return (
                <View key={index} style={{ alignItems: 'center', width: 50, marginHorizontal: 4 }}>
                  <View
                    style={{
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      height: 80,
                    }}
                  >
                    {/* Single bar for workout count */}
                    <View
                      style={{
                        backgroundColor: '#3b82f6',
                        borderTopLeftRadius: 4,
                        borderTopRightRadius: 4,
                        width: 24,
                        height: Math.max(height, 4),
                        minHeight: 4,
                      }}
                    />
                  </View>

                  {/* Date */}
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#4b5563',
                      marginTop: 8,
                      textAlign: 'center',
                    }}
                  >
                    {`${date.getDate()}/${date.getMonth() + 1}`}
                  </Text>

                  {/* Workout count */}
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#6b7280',
                      textAlign: 'center',
                      marginTop: 4,
                    }}
                  >
                    {trend.count}
                  </Text>
                </View>
              );
            })}
          </View>
        </ScrollView>

        {/* Summary */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            marginTop: 16,
            paddingTop: 16,
            borderTopWidth: 1,
            borderTopColor: '#f3f4f6',
          }}
        >
          <Text style={{ fontSize: 14, color: '#4b5563', textAlign: 'center' }}>
            {trends.length} day{trends.length !== 1 ? 's' : ''} tracked •{' '}
            {trends.reduce((sum, trend) => sum + trend.count, 0)} total workouts
          </Text>
        </View>
      </View>
    </View>
  );
};
