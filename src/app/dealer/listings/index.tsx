import Page from '@/components/Page';
import ListingRow from '@/components/ListingRow';
import Button from '@/components/Button';
import { useDealer } from '@/store/dealer';
import { router } from 'expo-router';
export default function ListingsScreen() {
  const myCars = useDealer((s) => s.cars);
  return (
    <Page
      title="Mes annonces"
      subtitle={
        myCars.length + (myCars.length === 1 ? ' annonce' : ' annonces')
      }
    >
      <Button
        label="Ajouter une voiture +"
        onPress={() => router.push('/dealer/listings/new')}
      />
      {myCars.map((car) => (
        <ListingRow car={car} key={car.id} />
      ))}
    </Page>
  );
}
