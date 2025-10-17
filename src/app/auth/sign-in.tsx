import { VStack } from '@/components/ui/vstack';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signInSchema, SignInSchema } from '../../schemas/auth/sign-in.schema';
import TextInput from '../../../components/form/text-input';
import { Button } from '../../../components/button';
import { useRouter } from 'expo-router';
import { Box } from '../../../components/ui/box';
import { Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useAuth, useLogin } from '../../lib/hooks/useAuth';

const defaultValues: SignInSchema = {
  email: '',
  password: '',
};

export default function SignIn() {
  const { mutate: loginUser, isPending } = useLogin();

  const router = useRouter();
  const methods = useForm<SignInSchema>({
    resolver: zodResolver(signInSchema),
    defaultValues,
  });

  const onSubmit = async (data: SignInSchema) => {
    loginUser(data, {
      onSuccess: () => {
        Alert.alert('Login successful', 'You are now logged in');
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
              <VStack className="gap-4 flex-1 justify-center">
                <TextInput name="email" label="Email" placeholder="Enter your email" />
                <TextInput
                  name="password"
                  label="Password"
                  placeholder="Enter your password"
                  secureTextEntry
                />
              </VStack>
              <VStack className="gap-4">
                <Button
                  text="Sign In"
                  onPress={methods.handleSubmit(onSubmit)}
                  variant="primary"
                  isLoading={isPending}
                />
                <Button
                  text="Sign Up"
                  variant="outline"
                  onPress={() => router.push('/auth/sign-up')}
                  isDisabled={isPending}
                />
              </VStack>
            </VStack>
          </FormProvider>
        </Box>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
