import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
 import { Feather } from "@expo/vector-icons";

export type ChatMessage = {
  id: string;
  role: "user" | "ai";
  text: string;
};

type Props = {
  apiBaseUrl?: string;
};

export default function ChatPane({ apiBaseUrl = "http://192.168.100.11:8000" }: Props) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [recording, setRecording] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const sendMessage = async () => {
    const prompt = input.trim();
    if (!prompt || loading) return;

    const userMsg: ChatMessage = {
      id: `${Date.now()}-u`,
      role: "user",
      text: prompt,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(`${apiBaseUrl}/execute-crew`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      const aiText: string =
        typeof data?.result === "string" ? data.result : JSON.stringify(data);

      const aiMsg: ChatMessage = {
        id: `${Date.now()}-a`,
        role: "ai",
        text: data?.status === "error" ? `Error: ${aiText}` : aiText,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-e`, role: "ai", text: `Network error: ${e?.message ?? e}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      className="flex-1"
    >
      <View className="flex-1 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-black/30 overflow-hidden">
        <ScrollView ref={scrollRef} contentContainerStyle={{ padding: 12 }} className="flex-1">
          {messages.length === 0 ? (
            <Text className="opacity-60 text-center mt-2 text-foreground-light dark:text-foreground-dark">
              Start chatting
            </Text>
          ) : (
            messages.map((m) => (
              <View
                key={m.id}
                className={[
                  "max-w-[85%] mb-3 px-4 py-2 rounded-2xl",
                  m.role === "user"
                    ? "self-end bg-brand-primary"
                    : "self-start bg-gray-200 dark:bg-gray-800",
                ].join(" ")}
              >
                <Text
                  className={
                    m.role === "user"
                      ? "text-white"
                      : "text-foreground-light dark:text-foreground-dark"
                  }
                >
                  {m.text}
                </Text>
              </View>
            ))
          )}
          {loading && (
            <View className="self-start bg-gray-200 dark:bg-gray-800 rounded-2xl px-4 py-2">
              <ActivityIndicator size="small" />
            </View>
          )}
        </ScrollView>

        <View className="border-t border-gray-200 dark:border-gray-700 p-2">
          <View className="flex-row items-center gap-2">
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Type your message..."
              placeholderTextColor="#9ca3af"
              editable={!loading}
              multiline
              className="flex-1 text-base px-4 py-2 rounded-full bg-white dark:bg-gray-900 text-foreground-light dark:text-foreground-dark"
              style={{ maxHeight: 120 }}
            />
            <Pressable
              onPress={() => setRecording((r) => !r)}
              className={`rounded-full p-3 ${
                recording ? "bg-red-500" : "bg-gray-200 dark:bg-gray-800"
              }`}
              accessibilityLabel={recording ? "Stop voice input" : "Start voice input"}
            >
              <Feather name={recording ? "mic" : "mic-off"} size={18} color={recording ? "#ffffff" : "#9ca3af"} />
            </Pressable>
            <Pressable
              onPress={sendMessage}
              disabled={loading || input.trim().length === 0}
              className={`rounded-full px-4 py-2 ${
                loading || input.trim().length === 0
                  ? "bg-gray-300 dark:bg-gray-700"
                  : "bg-brand-primary active:opacity-80"
              }`}
            >
              <Text className="text-white font-semibold">Send</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
