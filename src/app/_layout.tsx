import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './splash-screen';
import '@/global.css';
import { QueryProvider } from '../lib/providers/QueryProvider';
import { useAuth } from '../lib/hooks/useAuth';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryProvider>
        <GluestackUIProvider mode="light">
          <SplashScreen />
          <Layout />
        </GluestackUIProvider>
      </QueryProvider>
    </SafeAreaProvider>
  );
}

function Layout() {
  const { isLogged } = useAuth();
  return (
    <Stack>
      <Stack.Protected guard={isLogged}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={!isLogged}>
        <Stack.Screen name="auth" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
