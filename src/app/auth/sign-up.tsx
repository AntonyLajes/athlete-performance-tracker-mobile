import { VStack } from '@/components/ui/vstack';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signUpSchema, SignUpSchema } from '../../schemas/auth/sign-up.schema';
import TextInput from '../../../components/form/text-input';
import { Button } from '../../../components/button';
import { Box } from '../../../components/ui/box';
import { ExperienceLevel } from '../../contracts/enums/experience-level.enum';
import Select from '../../../components/form/select';
import { Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRegisterUser } from '../../lib/hooks/useUser';
import { useRouter } from 'expo-router';

const experienceLevelOptions = {
  [ExperienceLevel.BEGINNER]: 'Beginner',
  [ExperienceLevel.INTERMEDIATE]: 'Intermediate',
  [ExperienceLevel.ADVANCED]: 'Advanced',
  [ExperienceLevel.PROFESSIONAL]: 'Professional',
};

const experienceLevelOptionsArray = Object.keys(experienceLevelOptions).map((key) => ({
  value: key,
  label: experienceLevelOptions[key as ExperienceLevel],
}));

const defaultValues: Partial<SignUpSchema> = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  sport: '',
};

export default function SignUp() {
  const { mutate: registerUser, isPending } = useRegisterUser();
  const router = useRouter();
  const methods = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
    defaultValues,
  });

  const onSubmit = (data: SignUpSchema) => {
    registerUser(data, {
      onSuccess: () => {
        Alert.alert('User registered successfully', 'Please sign in to continue');
        router.push('/auth/sign-in');
      },
      onError: (error) => {
        Alert.alert(`Error`, error.detail);
      },
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <Box className="h-full p-4 gap-4 w-full">
          <FormProvider {...methods}>
            <VStack className="justify-between h-full pb-16">
              <VStack className="gap-4">
                <TextInput name="name" label="Name" placeholder="Enter your name" />
                <TextInput name="email" label="Email" placeholder="Enter your email" />
                <TextInput
                  name="password"
                  label="Password"
                  placeholder="Enter your password"
                  secureTextEntry
                />
                <TextInput
                  name="confirmPassword"
                  label="Confirm Password"
                  placeholder="Enter your confirm password"
                  secureTextEntry
                />
                <TextInput name="sport" label="Sport" placeholder="Enter your sport" />
                <Select
                  name="experienceLevel"
                  label="Experience Level"
                  options={experienceLevelOptionsArray}
                />
              </VStack>
              <Button
                text="Sign Up"
                onPress={methods.handleSubmit(onSubmit)}
                variant="primary"
                isLoading={isPending}
              />
            </VStack>
          </FormProvider>
        </Box>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
