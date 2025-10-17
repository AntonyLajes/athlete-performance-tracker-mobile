import { VStack } from '@/components/ui/vstack';
import { ScrollView } from 'react-native';

export default function Dashboard() {
  return (
    <VStack className="flex-1">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      ></ScrollView>
    </VStack>
  );
}
