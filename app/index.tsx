import { Text, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { decrement, increment, reset } from "../store/counterSlice";
import ChatPane from "../components/ChatPane";

export default function Index() {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);

  return (
    <SafeAreaView className="flex-1 bg-surface-light dark:bg-surface-dark transition-colors duration-300">
      {/* Counter */}
      <View className="items-center justify-start gap-3 px-6 mt-4">
        <Text className="text-xl font-display font-semibold text-foreground-light dark:text-foreground-dark transition-colors">
          Redux Persist Counter
        </Text>
        <Text className="text-5xl font-display font-extrabold text-brand-primary">
          {count}
        </Text>
        <View className="flex-row gap-2">
          <Pressable
            onPress={() => dispatch(decrement())}
            className="rounded-lg bg-brand-primary px-5 py-3 active:opacity-80"
          >
            <Text className="text-white text-2xl font-semibold">-</Text>
          </Pressable>
          <Pressable
            onPress={() => dispatch(increment())}
            className="rounded-lg bg-brand-primary px-5 py-3 active:opacity-80"
          >
            <Text className="text-white text-2xl font-semibold">+</Text>
          </Pressable>
        </View>
        <Pressable
          onPress={() => dispatch(reset())}
          className="rounded-lg bg-danger px-4 py-2 active:opacity-80"
        >
          <Text className="text-white font-semibold">Reset</Text>
        </Pressable>
        <Text className="text-foreground-light dark:text-foreground-dark opacity-70 text-center">
          Increment a few times, reload/restart the app, and the value should persist.
        </Text>
      </View>

      {/* Chat window */}
      <View style={{ flex: 1 }} className="px-6 pb-0 mt-3">
        <ChatPane />
      </View>
    </SafeAreaView>
  );
}