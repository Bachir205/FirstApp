import { View, Text, StyleSheet } from "react-native";
import Constants from "expo-constants";
import { useTheme } from "@/context/ThemeContext";

export default function About() {
  const { colors } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.name, { color: colors.text }]}>DAUST Messenger</Text>
      <Text style={[styles.version, { color: colors.muted }]}>
        Version {Constants.expoConfig?.version ?? "1.0.0"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  name: { fontSize: 22, fontWeight: "bold" },
  version: { fontSize: 15 },
});
