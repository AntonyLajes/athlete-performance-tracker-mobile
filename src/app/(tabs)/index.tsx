import { Center } from "@/components/ui/center";
import { Text } from "@/components/ui/text";
import { VStack } from "../../../components/ui/vstack";

export default function Index() {
  return (
    <Center className="flex-1 border-2 border-red-500">
      <VStack>
        <Text>Home</Text>
      </VStack>
    </Center>
  );
}