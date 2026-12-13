import {
  Text,
  View,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useEffect, useState, useRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/Button';
import { useDealer } from '@/store/dealer';
export default function Conversation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const thread = useDealer((s) => s.threads.find((t) => t.id === id));
  const [text, setText] = useState('');
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    useDealer.getState().read(id);
    setText('');
  }, [id]);
  return (
    <SafeAreaView
      edges={['top']}
      style={{ flex: 1, backgroundColor: '#0A1B4D' }}
    >
      <KeyboardAvoidingView
        className="flex-1 bg-[#F4F8FF]"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View className="bg-[#0A1B4D] p-5 gap-1">
          <Text
            onPress={() => router.navigate('/dealer/messages')}
            className="text-blue-200"
          >
            ‹ Messages
          </Text>
          <Text className="text-white text-xl font-bold">{thread?.name}</Text>
          <Text className="text-blue-200">{thread?.vehicle}</Text>
        </View>
        <ScrollView
          ref={scroll}
          onContentSizeChange={() => scroll.current?.scrollToEnd()}
          className="flex-1 p-4"
          contentContainerStyle={{ paddingBottom: 30 }}
        >
          {thread?.lines.map((m, i) => (
            <View
              key={i}
              className={
                m.mine
                  ? 'bg-[#1456F0] self-end p-4 rounded-2xl mb-3 max-w-[85%]'
                  : 'bg-white self-start p-4 rounded-2xl mb-3 max-w-[85%]'
              }
            >
              <Text className={m.mine ? 'text-white' : 'text-slate-900'}>
                {m.text}
              </Text>
            </View>
          ))}
        </ScrollView>
        <View className="flex-row p-3 gap-2 bg-white">
          <TextInput
            className="flex-1 rounded-xl bg-slate-100 px-4 text-slate-900"
            placeholder="Write a reply…"
            value={text}
            onChangeText={setText}
          />
          <View className="w-20">
            <Button
              label="Send"
              onPress={() => {
                if (text.trim()) {
                  useDealer.getState().reply(id, text.trim());
                  setText('');
                }
              }}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
