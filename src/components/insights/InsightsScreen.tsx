import React, { useState } from 'react';
import { Alert, ScrollView, TouchableOpacity } from 'react-native';
import { VStack } from '../../../components/ui/vstack';
import { Box } from '../../../components/ui/box';
import { Text } from '../../../components/ui/text';
import { Button } from '../../../components/button';
import { HStack } from '../../../components/ui/hstack';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
} from '../../../components/ui/modal';
import {
  useInsights,
  useDeleteInsight,
  useGeneratePerformanceInsight,
  useGenerateRecommendation,
  useGenerateRecoveryRecommendation,
} from '../../lib/hooks/useInsight';
import { Insight } from '../../contracts/entities/insight.entity';

const getInsightIcon = (type: string) => {
  switch (type) {
    case 'performance':
      return '📊';
    case 'recommendation':
      return '💡';
    case 'goal-progress':
      return '🎯';
    case 'recovery':
      return '🛌';
    default:
      return '📈';
  }
};

const getInsightColor = (type: string) => {
  switch (type) {
    case 'performance':
      return 'bg-primary-100 text-primary-700';
    case 'recommendation':
      return 'bg-warning-100 text-warning-700';
    case 'goal-progress':
      return 'bg-success-100 text-success-700';
    case 'recovery':
      return 'bg-info-100 text-info-700';
    default:
      return 'bg-typography-100 text-typography-700';
  }
};

const InsightCard: React.FC<{ insight: Insight; onDelete: (id: string) => void }> = ({
  insight,
  onDelete,
}) => {
  return (
    <Box className="bg-white rounded-2xl p-5 shadow-sm mb-4">
      <VStack className="gap-4">
        {/* Header with type badge and delete icon */}
        <HStack className="justify-between items-center">
          <HStack className="gap-3 items-center">
            <Text className="text-2xl">{getInsightIcon(insight.insight_type)}</Text>
            <Box className={`rounded-full px-4 py-2 ${getInsightColor(insight.insight_type)}`}>
              <Text className="text-sm font-bold capitalize">
                {insight.insight_type.replace('-', ' ')}
              </Text>
            </Box>
          </HStack>
          <TouchableOpacity
            onPress={() => onDelete(insight.id)}
            className="p-2 rounded-full bg-error-50"
          >
            <Text className="text-error-600 text-lg">🗑️</Text>
          </TouchableOpacity>
        </HStack>

        {/* Content */}
        <VStack className="gap-2">
          <Text className="text-sm text-typography-700 leading-relaxed">{insight.content}</Text>
          <Text className="text-xs text-typography-500">
            {new Date(insight.created_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </VStack>
      </VStack>
    </Box>
  );
};

export const InsightsScreen: React.FC = () => {
  const { data: insights, isLoading } = useInsights();
  const { mutate: deleteInsight } = useDeleteInsight();
  const { mutate: generatePerformance, isPending: isGeneratingPerformance } =
    useGeneratePerformanceInsight();
  const { mutate: generateRecommendation, isPending: isGeneratingRecommendation } =
    useGenerateRecommendation();
  const { mutate: generateRecovery, isPending: isGeneratingRecovery } =
    useGenerateRecoveryRecommendation();

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [insightToDelete, setInsightToDelete] = useState<string | null>(null);

  const handleDelete = (insightId: string) => {
    setInsightToDelete(insightId);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (insightToDelete) {
      deleteInsight(insightToDelete);
      setDeleteModalOpen(false);
      setInsightToDelete(null);
    }
  };

  const cancelDelete = () => {
    setDeleteModalOpen(false);
    setInsightToDelete(null);
  };

  const handleGeneratePerformance = () => {
    generatePerformance(undefined, {
      onSuccess: () => {
        Alert.alert('Success', 'Performance insight generated!');
      },
      onError: (_error) => {
        Alert.alert('Error', 'Failed to generate performance insight');
      },
    });
  };

  const handleGenerateRecommendation = () => {
    generateRecommendation(undefined, {
      onSuccess: () => {
        Alert.alert('Success', 'Recommendation generated!');
      },
      onError: (_error) => {
        Alert.alert('Error', 'Failed to generate recommendation');
      },
    });
  };

  const handleGenerateRecovery = () => {
    generateRecovery(undefined, {
      onSuccess: () => {
        Alert.alert('Success', 'Recovery recommendation generated!');
      },
      onError: (_error) => {
        Alert.alert('Error', 'Failed to generate recovery recommendation');
      },
    });
  };

  if (isLoading) {
    return (
      <Box className="flex-1 bg-gradient-to-br from-primary-50 to-background-50">
        <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, paddingTop: 60 }}>
          <VStack className="gap-4 items-center">
            <Box className="w-20 h-20 bg-primary-200 rounded-full items-center justify-center">
              <Text className="text-2xl">📊</Text>
            </Box>
            <Text className="text-lg font-semibold text-typography-900">Loading insights...</Text>
          </VStack>
        </ScrollView>
      </Box>
    );
  }

  return (
    <>
      <Box className="flex-1 bg-gradient-to-br from-primary-50 to-background-50">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ padding: 20, paddingTop: 60, paddingBottom: 100 }}
        >
          <VStack className="gap-6">
            {/* Header */}
            <VStack className="gap-2 items-center">
              <Text className="text-2xl font-bold text-typography-900">📊 Insights</Text>
              <Text className="text-sm text-typography-600 text-center">
                AI-powered insights about your performance and recommendations
              </Text>
            </VStack>

            {/* Generate Buttons */}
            <Box className="bg-white rounded-2xl p-5 shadow-sm">
              <VStack className="gap-4">
                <Text className="text-lg font-semibold text-typography-900 mb-2">
                  Generate New Insights
                </Text>
                <VStack className="gap-3">
                  <Button
                    text={isGeneratingPerformance ? 'Generating...' : '📊 Performance Insight'}
                    onPress={handleGeneratePerformance}
                    isDisabled={isGeneratingPerformance}
                    className="bg-primary-500 py-3 rounded-xl"
                    size="md"
                  />
                  <Button
                    text={isGeneratingRecommendation ? 'Generating...' : '💡 Get Recommendation'}
                    onPress={handleGenerateRecommendation}
                    isDisabled={isGeneratingRecommendation}
                    className="bg-warning-500 py-3 rounded-xl"
                    size="md"
                  />
                  <Button
                    text={isGeneratingRecovery ? 'Generating...' : '🛌 Recovery Tips'}
                    onPress={handleGenerateRecovery}
                    isDisabled={isGeneratingRecovery}
                    className="bg-info-500 py-3 rounded-xl"
                    size="md"
                  />
                </VStack>
              </VStack>
            </Box>

            {/* Insights List */}
            <VStack className="gap-4">
              <Text className="text-lg font-semibold text-typography-900">
                Your Insights ({insights?.length || 0})
              </Text>
              {insights && insights.length > 0 ? (
                insights.map((insight) => (
                  <InsightCard key={insight.id} insight={insight} onDelete={handleDelete} />
                ))
              ) : (
                <Box className="bg-white rounded-2xl p-8 shadow-sm">
                  <VStack className="gap-3 items-center">
                    <Text className="text-4xl">📊</Text>
                    <Text className="text-lg font-semibold text-typography-900">
                      No insights yet
                    </Text>
                    <Text className="text-sm text-typography-600 text-center">
                      Generate your first insight to get personalized recommendations about your
                      performance!
                    </Text>
                  </VStack>
                </Box>
              )}
            </VStack>
          </VStack>
        </ScrollView>
      </Box>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={deleteModalOpen} onClose={cancelDelete} size="sm">
        <ModalBackdrop />
        <ModalContent>
          <ModalHeader>
            <VStack className="gap-1">
              <Text className="text-lg font-semibold text-typography-900">Delete Insight</Text>
              <Text className="text-sm text-typography-600">This action cannot be undone</Text>
            </VStack>
            <ModalCloseButton>
              <Text className="text-lg">✕</Text>
            </ModalCloseButton>
          </ModalHeader>

          <ModalBody>
            <Text className="text-sm text-typography-700">
              Are you sure you want to delete this insight? This action cannot be undone.
            </Text>
          </ModalBody>

          <ModalFooter>
            <HStack className="gap-3">
              <Button
                text="Cancel"
                onPress={cancelDelete}
                className="flex-1 bg-typography-300 py-3 rounded-xl"
                size="md"
              />
              <Button
                text="Delete"
                onPress={confirmDelete}
                className="flex-1 bg-error-500 py-3 rounded-xl"
                size="md"
              />
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
