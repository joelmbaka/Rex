import { Text, View, Pressable } from "react-native";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setMode, ThemeMode } from "../store/themeSlice";

export default function Dev() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.theme.mode);

  const Button = ({ label, value }: { label: string; value: ThemeMode }) => {
    const active = mode === value;
    return (
      <Pressable
        onPress={() => dispatch(setMode(value))}
        className={`rounded-full px-4 py-2 border transition-colors duration-300 ${
          active
            ? "bg-brand-primary border-brand-primary"
            : "bg-surface-light dark:bg-surface-dark border-gray-300 dark:border-gray-700"
        }`}
      >
        <Text
          className={`font-semibold ${
            active ? "text-white" : "text-foreground-light dark:text-foreground-dark"
          }`}
        >
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View className="flex-1 items-center justify-center gap-6 px-6 bg-surface-light dark:bg-surface-dark transition-colors duration-300">
      <Text className="text-2xl font-bold text-foreground-light dark:text-foreground-dark">Dev Tools</Text>
      <Text className="text-foreground-light dark:text-foreground-dark opacity-70">Choose Theme Mode</Text>
      <View className="flex-row gap-3">
        <Button label="System" value="system" />
        <Button label="Light" value="light" />
        <Button label="Dark" value="dark" />
      </View>

      <View className="mt-6 w-full max-w-[360px] items-stretch gap-3">
        <View className="rounded-2xl p-4 bg-white/70 dark:bg-black/30 border border-gray-200 dark:border-gray-800">
          <Text className="text-brand-primary font-semibold">Brand Primary</Text>
          <Text className="text-foreground-light dark:text-foreground-dark opacity-70">Used for primary actions</Text>
        </View>
        <View className="rounded-2xl p-4 bg-white/70 dark:bg-black/30 border border-gray-200 dark:border-gray-800">
          <Text className="text-brand-secondary font-semibold">Brand Secondary</Text>
          <Text className="text-foreground-light dark:text-foreground-dark opacity-70">Used for accents</Text>
        </View>
        <View className="rounded-2xl p-4 bg-white/70 dark:bg-black/30 border border-gray-200 dark:border-gray-800">
          <Text className="text-brand-accent font-semibold">Brand Accent</Text>
          <Text className="text-foreground-light dark:text-foreground-dark opacity-70">Highlights and badges</Text>
        </View>
      </View>
    </View>
  );
}
