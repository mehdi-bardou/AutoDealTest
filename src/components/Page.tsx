import {
  ScrollView,
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
export default function Page({
  title,
  subtitle,
  children,
  back = false,
}: React.PropsWithChildren<{
  title: string;
  subtitle?: string;
  back?: boolean;
}>) {
  const { top } = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-[#F4F8FF]"
    >
      <View
        style={{ paddingTop: top + 16 }}
        className="bg-[#0A1B4D] px-5 pb-6 flex-row items-center gap-3"
      >
        {back && (
          <Pressable
            accessibilityLabel="Back"
            hitSlop={10}
            onPress={() =>
              router.canGoBack()
                ? router.back()
                : router.replace('/dealer/dashboard')
            }
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </Pressable>
        )}
        <View className="flex-1">
          <Text className="text-white text-2xl font-bold">{title}</Text>
          {subtitle && <Text className="text-blue-200 mt-1">{subtitle}</Text>}
        </View>
      </View>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 44 }}
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
