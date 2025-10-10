import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider"
import { Stack } from "expo-router"
import { SafeAreaProvider } from 'react-native-safe-area-context'
import SplashScreen from "./splash-screen";
import '@/global.css'

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <GluestackUIProvider mode="light">
        <SplashScreen/>
        <Layout />
      </GluestackUIProvider>
    </SafeAreaProvider>
  );
}

function Layout() {
  return (
    <Stack>
      <Stack.Protected guard={false}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={true}>
        <Stack.Screen name="auth" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  )
}