import { Text, View, Pressable } from 'react-native';
import Page from '@/components/Page';
import { useDealer, unreadCount } from '@/store/dealer';
import { router } from 'expo-router';
export default function Messages() {
  const threads = useDealer((s) => s.threads);
  const unread = useDealer(unreadCount);
  return (
    <Page title="Messages" subtitle={unread + ' unread conversations'}>
      {threads.map((t) => (
        <Pressable
          key={t.id}
          className="bg-white rounded-2xl p-4 flex-row gap-3 items-center"
          onPress={() =>
            router.push({
              pathname: '/dealer/conversation',
              params: { id: t.id },
            })
          }
        >
          <View className="bg-blue-100 rounded-full w-12 h-12 items-center justify-center">
            <Text className="text-[#1456F0] font-bold">
              {t.name
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </Text>
          </View>
          <View className="flex-1 gap-1">
            <Text className="font-bold text-base text-slate-900">{t.name}</Text>
            <Text className="text-[#1456F0]">{t.vehicle}</Text>
            <Text numberOfLines={1} className="text-slate-500">
              {t.lines[t.lines.length - 1].text}
            </Text>
          </View>
          {t.unread && (
            <Text className="bg-red-500 text-white px-2 py-1 rounded-full text-xs">
              1
            </Text>
          )}
        </Pressable>
      ))}
    </Page>
  );
}
