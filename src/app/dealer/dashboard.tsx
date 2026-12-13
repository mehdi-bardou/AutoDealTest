import { View, ScrollView, Text } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import StatCard from '@/components/StatCard';
import MenuItem from '@/components/MenuItem';
import { useDealer, unreadCount, logout } from '@/store/dealer';

export default function Dashboard() {
  const unread = useDealer(unreadCount);
  const { top } = useSafeAreaInsets();
  const menuItems = [
    {
      label: 'Messages',
      icon: 'chatbox-outline',
      badge: unread,
      onPress: () => router.navigate('/dealer/messages'),
    },
    {
      label: 'Settings',
      icon: 'settings-outline',
      onPress: () => router.push('/dealer/settings'),
    },
    { label: 'Log Out', icon: 'log-out-outline', onPress: logout },
  ] as const;
  return (
    <ScrollView className="flex-1 bg-[#F4F8FF]">
      <View style={{ paddingTop: top + 20 }} className="bg-[#0A1B4D] px-5 pb-6">
        <Text className="text-white text-2xl font-bold">Auto Motos</Text>
        <Text className="text-blue-200 text-sm">Dealer Account</Text>
        <StatCard
          title="Messages"
          value={String(unread)}
          subtitle="Unread conversations"
          subtitleColor="gray"
        />
      </View>
      <View className="p-5 gap-5">
        <View className="bg-white px-4 rounded-2xl">
          {menuItems.map((item) => (
            <MenuItem key={item.label} {...item} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
