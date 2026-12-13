import Page from '@/components/Page';
import MenuItem from '@/components/MenuItem';
import { View } from 'react-native';
import { router } from 'expo-router';
import { plans } from '@/data/dealer';
import { useDealer, logout } from '@/store/dealer';
export default function Profile() {
  const plan = useDealer((s) => plans[s.plan]);
  return (
    <Page title="Auto Motos" subtitle="Dealer Account · Casablanca">
      <View className="rounded-2xl bg-white p-4">
        <MenuItem
          label="Settings"
          icon="settings-outline"
          onPress={() => router.push('/dealer/settings')}
        />
        <MenuItem
          label={'Subscription · ' + plan.name}
          icon="wallet-outline"
          onPress={() => router.push('/dealer/subscription')}
        />
        <MenuItem
          label="Analytics"
          icon="analytics-outline"
          onPress={() => router.push('/dealer/analytics')}
        />
        <MenuItem label="Log Out" icon="log-out-outline" onPress={logout} />
      </View>
    </Page>
  );
}
