import React, { useState } from 'react';
import { Alert, ScrollView } from 'react-native';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { userSchema, UserSchema, experienceLevels } from '../../schemas/user/user.schema';
import { useCurrentUser, useUpdateUser } from '../../lib/hooks/useUser';
import { useLogout } from '../../lib/hooks/useAuth';
import { VStack } from '../../../components/ui/vstack';
import { Box } from '../../../components/ui/box';
import { Text } from '../../../components/ui/text';
import { Button } from '../../../components/button';
import TextInput from '../../../components/form/text-input';
import Select from '../../../components/form/select';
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

const experienceLevelOptions = experienceLevels.map((level) => ({
  label: level.charAt(0).toUpperCase() + level.slice(1),
  value: level,
}));

export const AccountScreen: React.FC = () => {
  const { data: user, isLoading } = useCurrentUser();
  const { mutate: updateUser, isPending } = useUpdateUser();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const methods = useForm<UserSchema>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: user?.name || '',
      sport: user?.sport || '',
      experience_level: user?.experience_level || 'beginner',
    },
  });

  // Atualizar valores do form quando user carrega
  React.useEffect(() => {
    if (user) {
      methods.reset({
        name: user.name,
        sport: user.sport,
        experience_level: user.experience_level,
      });
    }
  }, [user, methods]);

  const onSubmit = (data: UserSchema) => {
    updateUser(data, {
      onSuccess: () => {
        Alert.alert('Success', 'Profile updated successfully!');
        setIsModalOpen(false);
      },
      onError: (error) => {
        Alert.alert('Error', error.detail || 'Failed to update profile');
      },
    });
  };

  const handleEdit = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    if (user) {
      methods.reset({
        name: user.name,
        sport: user.sport,
        experience_level: user.experience_level,
      });
    }
    setIsModalOpen(false);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          logout();
        },
      },
    ]);
  };

  const getExperienceColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-success-100 text-success-700';
      case 'intermediate':
        return 'bg-warning-100 text-warning-700';
      case 'advanced':
        return 'bg-info-100 text-info-700';
      case 'professional':
        return 'bg-primary-100 text-primary-700';
      default:
        return 'bg-typography-100 text-typography-700';
    }
  };

  const getSportEmoji = (sport: string) => {
    const sportEmojis: { [key: string]: string } = {
      running: '🏃‍♂️',
      cycling: '🚴‍♂️',
      swimming: '🏊‍♂️',
      weightlifting: '🏋️‍♂️',
      yoga: '🧘‍♀️',
      basketball: '🏀',
      football: '⚽',
      tennis: '🎾',
    };
    return sportEmojis[sport.toLowerCase()] || '🏃‍♂️';
  };

  if (isLoading) {
    return (
      <Box className="flex-1 bg-gradient-to-br from-primary-50 to-background-50">
        <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, paddingTop: 60 }}>
          <VStack className="gap-4 items-center">
            <Box className="w-20 h-20 bg-primary-200 rounded-full items-center justify-center">
              <Text className="text-2xl">👤</Text>
            </Box>
            <Text className="text-lg font-semibold text-typography-900">Loading...</Text>
          </VStack>
        </ScrollView>
      </Box>
    );
  }

  if (!user) {
    return (
      <Box className="flex-1 bg-gradient-to-br from-primary-50 to-background-50">
        <ScrollView className="flex-1" contentContainerStyle={{ padding: 20, paddingTop: 60 }}>
          <VStack className="gap-4 items-center">
            <Box className="w-20 h-20 bg-error-200 rounded-full items-center justify-center">
              <Text className="text-2xl">❌</Text>
            </Box>
            <Text className="text-lg font-semibold text-typography-900">
              Error loading user data
            </Text>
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
            {/* Profile Header */}
            <VStack className="gap-4 items-center">
              {/* Avatar */}
              <Box className="w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full items-center justify-center shadow-lg">
                <Text className="text-3xl text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </Text>
              </Box>

              {/* Name and Email */}
              <VStack className="gap-1 items-center">
                <Text className="text-2xl font-bold text-typography-900">{user.name}</Text>
                <Text className="text-sm text-typography-600">{user.email}</Text>
              </VStack>

              {/* Sport Badge */}
              <Box className="bg-white rounded-full px-4 py-2 shadow-sm">
                <HStack className="gap-2 items-center">
                  <Text className="text-lg">{getSportEmoji(user.sport)}</Text>
                  <Text className="text-sm font-medium text-typography-700 capitalize">
                    {user.sport}
                  </Text>
                </HStack>
              </Box>

              {/* Experience Level Badge */}
              <Box
                className={`rounded-full px-4 py-2 ${getExperienceColor(user.experience_level)}`}
              >
                <Text className="text-sm font-semibold capitalize">
                  {user.experience_level} Level
                </Text>
              </Box>
            </VStack>

            {/* Profile Details */}
            <VStack className="gap-4">
              <Box className="bg-white rounded-2xl p-6 shadow-sm">
                <VStack>
                  <Text className="text-lg font-semibold text-typography-900 mb-2">
                    Profile Information
                  </Text>

                  <VStack>
                    <HStack className="justify-between items-center py-3">
                      <VStack className="gap-1">
                        <Text className="text-sm text-typography-600">Full Name</Text>
                        <Text className="text-base font-medium text-typography-900">
                          {user.name}
                        </Text>
                      </VStack>
                      <Text className="text-lg">👤</Text>
                    </HStack>

                    <HStack className="justify-between items-center py-3">
                      <VStack className="gap-1">
                        <Text className="text-sm text-typography-600">Primary Sport</Text>
                        <Text className="text-base font-medium text-typography-900 capitalize">
                          {user.sport}
                        </Text>
                      </VStack>
                      <Text className="text-lg">{getSportEmoji(user.sport)}</Text>
                    </HStack>

                    <HStack className="justify-between items-center py-3">
                      <VStack className="gap-1">
                        <Text className="text-sm text-typography-600">Experience Level</Text>
                        <Text className="text-base font-medium text-typography-900 capitalize">
                          {user.experience_level}
                        </Text>
                      </VStack>
                      <Box
                        className={`w-3 h-3 rounded-full ${
                          user.experience_level === 'beginner'
                            ? 'bg-success-400'
                            : user.experience_level === 'intermediate'
                              ? 'bg-warning-400'
                              : user.experience_level === 'advanced'
                                ? 'bg-info-400'
                                : 'bg-primary-400'
                        }`}
                      />
                    </HStack>

                    <HStack className="justify-between items-center py-3">
                      <VStack className="gap-1">
                        <Text className="text-sm text-typography-600">Member Since</Text>
                        <Text className="text-base font-medium text-typography-900">
                          {new Date(user.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </Text>
                      </VStack>
                      <Text className="text-lg">📅</Text>
                    </HStack>
                  </VStack>
                </VStack>
              </Box>

              <Button text="Edit Profile" onPress={handleEdit} />

              <Button
                text={isLoggingOut ? 'Logging out...' : 'Logout'}
                onPress={handleLogout}
                isDisabled={isLoggingOut}
                variant="destructive"
              />
            </VStack>
          </VStack>
        </ScrollView>
      </Box>

      {/* Edit Profile Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCancel} size="md">
        <ModalBackdrop />
        <ModalContent>
          <FormProvider {...methods}>
            <ModalHeader>
              <VStack className="gap-1">
                <Text className="text-lg font-semibold text-typography-900">Edit Profile</Text>
                <Text className="text-sm text-typography-600">Update your profile information</Text>
              </VStack>
              <ModalCloseButton>
                <Text className="text-lg">✕</Text>
              </ModalCloseButton>
            </ModalHeader>

            <ModalBody>
              <VStack className="gap-4">
                <VStack className="gap-2">
                  <Text className="text-sm text-typography-600 font-medium">Email</Text>
                  <Box className="bg-background-50 rounded-lg px-3 py-2 border border-border-200">
                    <Text className="text-base text-typography-900">{user?.email}</Text>
                  </Box>
                  <Text className="text-xs text-typography-500">Email cannot be changed</Text>
                </VStack>

                <TextInput name="name" label="Full Name *" placeholder="Enter your full name" />

                <TextInput
                  name="sport"
                  label="Primary Sport *"
                  placeholder="Enter your primary sport"
                />

                <Select
                  name="experience_level"
                  label="Experience Level *"
                  options={experienceLevelOptions}
                  placeholder="Select your experience level"
                />
              </VStack>
            </ModalBody>

            <ModalFooter>
              <HStack className="gap-3">
                <Button
                  text="Cancel"
                  onPress={handleCancel}
                  className="flex-1 bg-typography-300 py-3 rounded-xl"
                  size="md"
                />
                <Button
                  text={isPending ? 'Saving...' : 'Save Changes'}
                  onPress={methods.handleSubmit(onSubmit)}
                  isDisabled={isPending}
                  className="flex-1 bg-primary-500 py-3 rounded-xl shadow-sm"
                  size="md"
                />
              </HStack>
            </ModalFooter>
          </FormProvider>
        </ModalContent>
      </Modal>
    </>
  );
};
