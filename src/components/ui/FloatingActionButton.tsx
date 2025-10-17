import React, { useState } from 'react';
import { TouchableOpacity, Animated, Dimensions } from 'react-native';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

const { width: screenWidth } = Dimensions.get('window');

interface FloatingActionButtonProps {
  onWorkoutPress: () => void;
  onGoalPress: () => void;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onWorkoutPress,
  onGoalPress,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [animation] = useState(new Animated.Value(0));

  const toggleExpanded = () => {
    const toValue = isExpanded ? 0 : 1;

    Animated.spring(animation, {
      toValue,
      useNativeDriver: true,
      tension: 100,
      friction: 8,
    }).start();

    setIsExpanded(!isExpanded);
  };

  const workoutRotation = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'],
  });

  const workoutTranslateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -80],
  });

  const goalTranslateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -140],
  });

  const workoutOpacity = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  const goalOpacity = animation.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });

  return (
    <Box className="absolute bottom-6 right-6 z-50">
      {/* Workout Option */}
      <Animated.View
        style={{
          position: 'absolute',
          transform: [{ translateY: workoutTranslateY }, { translateX: -15 }],
          opacity: workoutOpacity,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            onWorkoutPress();
            toggleExpanded();
          }}
          className="bg-white rounded-full shadow-lg border border-gray-200"
          style={{
            width: 56,
            height: 56,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text className="text-blue-500 text-xl">🏃‍♂️</Text>
        </TouchableOpacity>
        <Box className="absolute right-20 top-2 bg-gray-800 rounded-lg px-3 py-1">
          <Text className="text-white text-sm font-medium">New Workout</Text>
        </Box>
      </Animated.View>

      {/* Goal Option */}
      <Animated.View
        style={{
          position: 'absolute',
          transform: [{ translateY: goalTranslateY }, { translateX: -15 }],
          opacity: goalOpacity,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            onGoalPress();
            toggleExpanded();
          }}
          className="bg-white rounded-full shadow-lg border border-gray-200"
          style={{
            width: 56,
            height: 56,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text className="text-green-500 text-xl">🎯</Text>
        </TouchableOpacity>
        <Box className="absolute right-20 top-2 bg-gray-800 rounded-lg px-3 py-1">
          <Text className="text-white text-sm font-medium">New Goal</Text>
        </Box>
      </Animated.View>

      {/* Main FAB */}
      <TouchableOpacity
        onPress={toggleExpanded}
        className="bg-blue-500 rounded-full shadow-lg"
        style={{
          width: 56,
          height: 56,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Animated.Text
          style={{
            transform: [{ rotate: workoutRotation }],
            fontSize: 24,
            color: 'white',
            fontWeight: '300',
            textAlign: 'center',
            lineHeight: 24,
            width: 24,
            height: 24,
            textAlignVertical: 'center',
          }}
        >
          +
        </Animated.Text>
      </TouchableOpacity>
    </Box>
  );
};
