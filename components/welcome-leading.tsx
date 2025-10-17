import { Text } from './ui/text';
import { VStack } from './ui/vstack';

export default function WelcomeLeading() {
  return (
    <VStack>
      <Text size="lg">Hey, John Doe!</Text>
      <Text size="2xl" bold>
        Ready to start your day? 🚀
      </Text>
    </VStack>
  );
}
