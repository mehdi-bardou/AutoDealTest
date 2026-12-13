import Page from '@/components/Page';
import StatCard from '@/components/StatCard';
import { useDealer } from '@/store/dealer';
import { View } from 'react-native';
export default function Analytics() {
  const cars = useDealer((s) => s.cars);
  const sold = cars.filter((c) => c.status === 'sold');
  const active = cars.filter((c) => c.status === 'active');
  return (
    <Page back title="Analytics" subtitle="Inventory overview">
      <View>
        <StatCard
          title="Active listings"
          value={String(active.length)}
          subtitle={cars.filter((c) => c.status === 'draft').length + ' drafts'}
          subtitleColor="gray"
        />
        <StatCard
          title="Cars sold"
          value={String(sold.length)}
          subtitle={
            sold.reduce((sum, c) => sum + c.price, 0).toLocaleString() +
            ' MAD at listed prices'
          }
        />
        <StatCard
          title="Active inventory · MAD"
          value={active.reduce((sum, c) => sum + c.price, 0).toLocaleString()}
          subtitle="Total asking price"
          subtitleColor="gray"
        />
      </View>
    </Page>
  );
}
