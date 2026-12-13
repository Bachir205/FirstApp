import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";

export default function Home() {
  const { colors } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>DAUST Messenger</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>
        Open Contacts or Favourites below, or swipe from the left for the menu.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    gap: 8,
  },
  title: { fontSize: 24, fontWeight: "bold" },
  subtitle: { fontSize: 15, textAlign: "center" },
});
