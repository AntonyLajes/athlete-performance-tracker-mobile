import React, { useState, useEffect } from 'react';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { ActivityIndicator } from 'react-native';
import { useAuth } from '../../lib/hooks/useAuth';

export const AuthLoadingScreen: React.FC = () => {
  const { isLoading, user } = useAuth();
  const [loadingMessage, setLoadingMessage] = useState('Initializing...');

  useEffect(() => {
    if (!isLoading) return;

    const messages = [
      'Checking authentication...',
      'Validating token...',
      'Loading user data...',
      'Almost ready...',
    ];

    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % messages.length;
      setLoadingMessage(messages[currentIndex]);
    }, 1500);

    // Set initial message after a short delay to avoid synchronous setState
    const timeout = setTimeout(() => {
      setLoadingMessage(messages[0]);
    }, 100);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [isLoading]);

  if (!isLoading) {
    return null;
  }

  return (
    <Box className="flex-1 justify-center items-center bg-gray-50">
      <Box className="items-center">
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text className="text-lg font-semibold text-gray-800 mt-4 mb-2">
          {user ? `Welcome back, ${user.name}!` : 'Loading...'}
        </Text>
        <Text className="text-sm text-gray-500 text-center px-8">{loadingMessage}</Text>
      </Box>
    </Box>
  );
};
