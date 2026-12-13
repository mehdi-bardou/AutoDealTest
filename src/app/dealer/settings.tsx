import Page from '@/components/Page';
import { View, Switch, Text } from 'react-native';
import MenuItem from '@/components/MenuItem';
import { useDealer, logout } from '@/store/dealer';
export default function Settings() {
  const enabled = useDealer((s) => s.notifications);
  return (
    <Page back title="Settings" subtitle="Auto Motos · Demo account">
      <View className="bg-white rounded-2xl p-4 gap-4">
        <Text className="text-slate-500">contact@automotos.example</Text>
        <View className="flex-row items-center justify-between">
          <Text className="text-base">Message notifications</Text>
          <Switch
            value={enabled}
            onValueChange={(notifications) =>
              useDealer.setState({ notifications })
            }
          />
        </View>
        <MenuItem label="Log Out" icon="log-out-outline" onPress={logout} />
      </View>
    </Page>
  );
}
