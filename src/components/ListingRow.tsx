import { router } from 'expo-router';
import { View, Text, Image, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Car, CarStatus } from '@/types/car';

const STATUS_LABEL: Record<CarStatus, string> = {
  active: 'Active',
  sold: 'Vendue',
  draft: 'Brouillon',
};

const STATUS_BG: Record<CarStatus, string> = {
  active: 'bg-green-100',
  sold: 'bg-slate-200',
  draft: 'bg-amber-100',
};

const STATUS_TEXT: Record<CarStatus, string> = {
  active: 'text-green-700',
  sold: 'text-slate-600',
  draft: 'text-amber-700',
};

type Props = {
  car: Car;
};

export default function ListingRow({ car }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      className="flex-row rounded-2xl bg-white p-3"
      onPress={() =>
        router.push({
          pathname: '/dealer/listings/[id]/edit',
          params: { id: car.id },
        })
      }
    >
      {car.images.length ? (
        <Image
          className="h-20 w-24 rounded-xl"
          source={{ uri: car.images[0] }}
        />
      ) : (
        <View className="h-20 w-24 items-center justify-center rounded-xl bg-[#F4F8FF]">
          <Ionicons name="car-sport" size={32} color="#1456F0" />
        </View>
      )}

      <View className="ml-3 flex-1 justify-between">
        <Text className="text-base font-bold text-[#0F172A]">
          {car.brand} {car.model}
        </Text>
        <Text className="text-xs text-[#64748B]">
          {car.year} · {car.mileage.toLocaleString()} km
        </Text>
        <View className="flex-row flex-wrap gap-1 items-center justify-between">
          <Text className="text-lg font-bold text-[#1456F0]">
            {car.price.toLocaleString()} MAD
          </Text>
          <View className={`rounded-full px-2 py-1 ${STATUS_BG[car.status]}`}>
            <Text
              className={`text-xs font-semibold ${STATUS_TEXT[car.status]}`}
            >
              {STATUS_LABEL[car.status]}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
