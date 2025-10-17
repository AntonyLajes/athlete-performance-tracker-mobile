import { useAuth } from '../src/lib/hooks/useAuth';
import { Text } from './ui/text';
import { VStack } from './ui/vstack';

export default function WelcomeLeading() {
  const { user } = useAuth();
  return (
    <VStack>
      <Text size="lg">Hey, {user?.name}!</Text>
      <Text size="2xl" bold>
        Ready to start your day? 🚀
      </Text>
    </VStack>
  );
}
