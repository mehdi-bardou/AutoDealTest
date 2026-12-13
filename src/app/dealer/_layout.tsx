import { Tabs, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text } from 'react-native';
import Button from '@/components/Button';
import { useDealer, unreadCount } from '@/store/dealer';

export default function DealerLayout() {
  const unread = useDealer(unreadCount);
  const signedIn = useDealer((s) => s.signedIn);
  if (!signedIn)
    return (
      <View className="flex-1 justify-center bg-[#F4F8FF] p-6 gap-5">
        <Text className="text-2xl font-bold text-[#0A1B4D]">Signed out</Text>
        <Button
          label="Open demo account"
          onPress={() => {
            useDealer.setState({ signedIn: true });
            setTimeout(() => router.replace('/dealer/dashboard'), 0);
          }}
        />
      </View>
    );
  return (
    <Tabs
      backBehavior="history"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#1456F0',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="grid-outline" size={size} color={typeof color === "string" ? color : "#94A3B8"} />
          ),
        }}
      />
      <Tabs.Screen
        name="listings"
        options={{
          title: 'Listings',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="car-outline" size={size} color={typeof color === "string" ? color : "#94A3B8"} />
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          tabBarBadge: unread || undefined,
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="chatbox-outline" size={size} color={typeof color === "string" ? color : "#94A3B8"} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="person-outline" size={size} color={typeof color === "string" ? color : "#94A3B8"} />
          ),
        }}
      />
      {['analytics', 'subscription', 'settings', 'conversation'].map((name) => (
        <Tabs.Screen key={name} name={name} options={{ href: null }} />
      ))}
    </Tabs>
  );
}
