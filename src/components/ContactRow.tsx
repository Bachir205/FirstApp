import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import type { CONTACTS } from "@/data/contacts";
import { useTheme } from "@/context/ThemeContext";

export type Contact = (typeof CONTACTS)[number];

export function ContactRow({
  contact,
  favourite = false,
}: {
  contact: Contact;
  favourite?: boolean;
}) {
  const { colors } = useTheme();

  return (
    <View style={styles.row}>
      <Image
        source={`https://i.pravatar.cc/100?u=${contact.id}`}
        style={styles.avatar}
      />
      <View style={styles.rowText}>
        <Text style={[styles.name, { color: colors.text }]}>{contact.name}</Text>
        <Text style={[styles.program, { color: colors.muted }]}>
          {contact.program}
        </Text>
      </View>
      {favourite && (
        <Text style={[styles.star, { color: colors.accent }]}>★</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  rowText: { flex: 1 },
  name: { fontSize: 16, fontWeight: "600" },
  program: { fontSize: 13 },
  star: { fontSize: 18 },
});
