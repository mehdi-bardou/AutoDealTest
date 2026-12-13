import Page from '@/components/Page';
import { View, Text } from 'react-native';
import { plans } from '@/data/dealer';
import { useDealer } from '@/store/dealer';
import Button from '@/components/Button';
export default function Subscription() {
  const selected = useDealer((s) => s.plan);
  return (
    <Page back title="Subscription" subtitle="Demo plans · No payment required">
      {plans.map((p, i) => (
        <View key={p.name} className="bg-white rounded-2xl p-5 gap-3">
          <Text className="text-xl text-[#0A1B4D] font-bold">{p.name}</Text>
          <Text className="text-slate-500">
            {p.price} MAD / month · {p.limit} listings
          </Text>
          {i === selected ? (
            <Text className="text-green-600 font-bold">✓ Current plan</Text>
          ) : (
            <Button
              label={'Choose ' + p.name}
              onPress={() => useDealer.setState({ plan: i })}
            />
          )}
        </View>
      ))}
    </Page>
  );
}
