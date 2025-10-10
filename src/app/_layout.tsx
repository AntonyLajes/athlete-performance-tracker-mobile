import { GluestackUIProvider } from "../../components/ui/gluestack-ui-provider"
import { Stack } from "expo-router"
import { SafeAreaProvider } from 'react-native-safe-area-context'
import '@/global.css'

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <GluestackUIProvider mode="light">
          <Stack>
              <Stack.Screen name="index" options={{ headerShown: false }} />
          </Stack>
      </GluestackUIProvider>
    </SafeAreaProvider>
  );
}