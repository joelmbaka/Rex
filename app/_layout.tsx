import "react-native-reanimated";
import "../global.css";
import { Tabs } from "expo-router";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { persistor } from "../store";
import { useColorScheme as useDeviceColorScheme, View } from "react-native";
import { useAppSelector } from "../store/hooks";
import { useFonts } from "expo-font";
import { Feather } from "@expo/vector-icons";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <ThemedTabsLayout />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

function ThemedTabsLayout() {
  const systemScheme = useDeviceColorScheme();
  const mode = useAppSelector((s) => s.theme.mode);
  const scheme = mode === "system" ? systemScheme : mode;

  const [fontsLoaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <View className={scheme === "dark" ? "dark flex-1" : "flex-1"}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: scheme === "dark" ? "#6366f1" : "#4338ca",
          tabBarStyle: {
            backgroundColor: scheme === "dark" ? "#0b1220" : "#ffffff",
            borderTopColor: scheme === "dark" ? "#1f2937" : "#e5e7eb",
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <Feather name="home" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="dev"
          options={{
            title: "Dev",
            tabBarIcon: ({ color, size }) => (
              <Feather name="tool" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
