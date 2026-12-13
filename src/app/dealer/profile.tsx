import Page from '@/components/Page';
import MenuItem from '@/components/MenuItem';
import { View } from 'react-native';
import { router } from 'expo-router';
import { logout } from '@/store/dealer';
export default function Profile() {
  return (
    <Page title="Auto Motos" subtitle="Dealer Account · Casablanca">
      <View className="rounded-2xl bg-white p-4">
        <MenuItem
          label="Settings"
          icon="settings-outline"
          onPress={() => router.push('/dealer/settings')}
        />
        <MenuItem label="Log Out" icon="log-out-outline" onPress={logout} />
      </View>
    </Page>
  );
}
