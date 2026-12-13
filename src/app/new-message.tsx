import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useTheme } from "@/context/ThemeContext";

export default function NewMessage() {
  const router = useRouter();
  const { colors } = useTheme();
  const [text, setText] = useState("");

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <TextInput
        style={[
          styles.input,
          {
            borderColor: colors.inputBorder,
            color: colors.text,
            backgroundColor: colors.card,
          },
        ]}
        placeholder="To…"
        placeholderTextColor={colors.muted}
        value={text}
        onChangeText={setText}
      />
      <Pressable
        accessibilityRole="button"
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={() => router.back()}
      >
        <Text style={[styles.buttonLabel, { color: colors.primaryText }]}>
          Close
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 12 },
  input: {
    height: 40,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
  },
  button: {
    alignSelf: "flex-start",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  buttonLabel: { fontWeight: "600" },
});
