import { Tabs } from 'expo-router';
import { ChartBarIcon, HomeIcon } from 'lucide-react-native';

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <HomeIcon color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, size }) => <ChartBarIcon color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
