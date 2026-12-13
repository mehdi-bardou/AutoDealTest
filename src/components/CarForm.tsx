import { View, Text, TextInput, Image, Pressable } from 'react-native';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import * as Picker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { choices } from '@/types/car';
import { dealerId } from '@/data/dealer';
import { useDealer } from '@/store/dealer';
import Page from './Page';
import Button from './Button';

const required = z.string().trim().min(1, 'Required');
const number = z
  .string()
  .regex(/^\d{1,9}$/, 'Enter a whole number (up to 9 digits)');
const schema = z.object({
  brand: required,
  model: required,
  description: required,
  year: number.refine(
    (v) => +v >= 1900 && +v <= new Date().getFullYear() + 1,
    'Invalid year',
  ),
  mileage: number,
  price: number.refine((v) => +v > 0, 'Enter a positive price'),
  fuel: z.enum(choices.fuel),
  transmission: z.enum(choices.transmission),
  bodyType: z.enum(choices.bodyType),
  status: z.enum(choices.status),
});
const fields = {
  brand: 'Brand',
  model: 'Model',
  year: 'Year',
  mileage: 'Mileage (km)',
  price: 'Price (MAD)',
  description: 'Description',
};
const groups = {
  fuel: 'Fuel',
  transmission: 'Transmission',
  bodyType: 'Body type',
  status: 'Status',
};
export default function CarForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const car = useDealer((s) => s.cars.find((c) => c.id === id));
  const [images, setImages] = useState(car?.images ?? []);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      brand: car?.brand ?? '',
      model: car?.model ?? '',
      description: car?.description ?? '',
      year: String(car?.year ?? ''),
      price: String(car?.price ?? ''),
      mileage: String(car?.mileage ?? ''),
      fuel: car?.fuel ?? 'petrol',
      transmission: car?.transmission ?? 'manual',
      bodyType: car?.bodyType ?? 'sedan',
      status: car?.status ?? 'active',
    },
  });
  function finish() {
    router.dismissTo('/dealer/listings');
  }
  async function pick() {
    setError('');
    try {
      const result = await Picker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsMultipleSelection: true,
        quality: 0.8,
      });
      if (!result.canceled)
        setImages((prev) =>
          Array.from(new Set([...prev, ...result.assets.map((a) => a.uri)])),
        );
    } catch {
      setError('Could not open photos. Check gallery access and retry.');
    }
  }
  const submit = handleSubmit((v) => {
    useDealer
      .getState()
      .save({
        ...v,
        year: Number(v.year),
        price: Number(v.price),
        mileage: Number(v.mileage),
        images,
        id: car?.id ?? String(Date.now()),
        dealerId,
      });
    finish();
  });
  if (id && !car) return <Page back title="Listing unavailable" />;
  return (
    <Page
      back
      title={car ? 'Edit listing' : 'Add a New Car'}
      subtitle="Vehicle details · Auto Motos"
    >
      <View className="rounded-2xl bg-white p-4 gap-4">
        <Text className="font-bold text-lg text-[#0A1B4D]">Photos</Text>
        {images.map((uri, i) => (
          <View key={uri} className="flex-row items-center gap-3">
            <Image className="w-20 h-16 rounded-xl" source={{ uri }} />
            <Text
              className="flex-1 text-[#1456F0]"
              onPress={() =>
                setImages([uri, ...images.filter((x) => x !== uri)])
              }
            >
              {i ? 'Set cover' : '✓ Cover'}
            </Text>
            <Text
              className="text-red-500"
              onPress={() => setImages(images.filter((x) => x !== uri))}
            >
              Remove
            </Text>
          </View>
        ))}
        <Button label="+ Select photos" onPress={pick} />
        {error ? <Text className="text-red-500">{error}</Text> : null}
        {(Object.keys(fields) as (keyof typeof fields)[]).map((name) => (
          <Controller
            key={name}
            name={name}
            control={control}
            render={({ field, fieldState }) => (
              <View className="gap-2">
                <Text className="font-semibold text-slate-700">
                  {fields[name]}
                </Text>
                <TextInput
                  ref={field.ref}
                  accessibilityLabel={fields[name]}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
                  value={field.value}
                  onBlur={field.onBlur}
                  onChangeText={field.onChange}
                  multiline={name === 'description'}
                  keyboardType={
                    ['year', 'mileage', 'price'].includes(name)
                      ? 'number-pad'
                      : 'default'
                  }
                />
                {fieldState.error && (
                  <Text className="text-red-500">
                    {fieldState.error.message}
                  </Text>
                )}
              </View>
            )}
          />
        ))}
        {(Object.keys(groups) as (keyof typeof groups)[]).map((name) => (
          <Controller
            key={name}
            name={name}
            control={control}
            render={({ field }) => (
              <View className="gap-2">
                <Text className="font-semibold text-slate-700">
                  {groups[name]}
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {choices[name].map((option) => (
                    <Pressable
                      key={option}
                      onPress={() => field.onChange(option)}
                      className={
                        option === field.value
                          ? 'rounded-xl bg-[#1456F0] p-3'
                          : 'rounded-xl bg-slate-100 p-3'
                      }
                    >
                      <Text
                        className={
                          option === field.value
                            ? 'text-white capitalize'
                            : 'text-slate-600 capitalize'
                        }
                      >
                        {option}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            )}
          />
        ))}
      </View>
      {Object.keys(errors).length > 0 && (
        <Text className="text-red-500">
          Check the fields highlighted above.
        </Text>
      )}
      <Button
        label={car ? 'Save changes' : 'Create listing'}
        onPress={() => submit()}
      />
      {car && (
        <View className="items-center gap-4">
          {confirm ? (
            <>
              <Text>
                Delete {car.brand} {car.model}?
              </Text>
              <Text onPress={() => setConfirm(false)}>Cancel</Text>
              <Text
                className="text-red-500 font-bold"
                onPress={() => {
                  useDealer.getState().remove(car.id);
                  finish();
                }}
              >
                Confirm deletion
              </Text>
            </>
          ) : (
            <Text className="text-red-500 p-3" onPress={() => setConfirm(true)}>
              Delete listing
            </Text>
          )}
        </View>
      )}
    </Page>
  );
}
