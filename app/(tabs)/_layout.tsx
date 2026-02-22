import { Tabs } from 'expo-router';
import { Text } from 'react-native';

function TabIcon({ name }: { name: string }) {
  return <Text style={{ fontSize: 18 }}>{name}</Text>;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2563eb',
        headerTitle: '나를 담다',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '홈',
          tabBarIcon: () => <TabIcon name="🏠" />,
        }}
      />
    </Tabs>
  );
}
