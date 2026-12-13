import { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Link } from "expo-router";
import { ContactRow } from "@/components/ContactRow";
import { CONTACTS } from "@/data/contacts";
import { useFavourites } from "@/context/FavouritesContext";
import { useTheme } from "@/context/ThemeContext";

export default function Contacts() {
  const [query, setQuery] = useState("");
  const { isFavourite } = useFavourites();
  const { colors } = useTheme();

  const filtered = useMemo(
    () =>
      CONTACTS.filter((contact) =>
        contact.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [query]
  );

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      data={filtered}
      keyExtractor={(contact) => contact.id}
      renderItem={({ item }) => (
        <Link
          href={{ pathname: "/contacts/[id]", params: { id: item.id } }}
          asChild
        >
          <Pressable>
            <ContactRow contact={item} favourite={isFavourite(item.id)} />
          </Pressable>
        </Link>
      )}
      ListHeaderComponent={
        <View>
          <View style={styles.headerRow}>
            <Text style={[styles.h1, { color: colors.primary }]}>Contacts</Text>
            <View style={styles.headerActions}>
              <Text style={[styles.count, { color: colors.muted }]}>
                ({filtered.length})
              </Text>
              <Link href="/new-message" asChild>
                <Pressable accessibilityRole="button">
                  <Text style={[styles.action, { color: colors.primary }]}>
                    New
                  </Text>
                </Pressable>
              </Link>
            </View>
          </View>
          <TextInput
            style={[
              styles.search,
              {
                borderColor: colors.inputBorder,
                color: colors.text,
                backgroundColor: colors.card,
              },
            ]}
            placeholder="Search…"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
          />
        </View>
      }
      ItemSeparatorComponent={() => (
        <View style={[styles.separator, { backgroundColor: colors.border }]} />
      )}
      ListEmptyComponent={
        <Text style={[styles.empty, { color: colors.muted }]}>
          No contact matches &quot;{query}&quot;.
        </Text>
      }
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerStyle={{ padding: 16 }}
    />
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 8,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  h1: { fontSize: 22, fontWeight: "bold" },
  count: { fontSize: 14 },
  action: { fontWeight: "600", fontSize: 15 },
  separator: { height: 1 },
  empty: { textAlign: "center", paddingVertical: 32 },
  search: {
    height: 40,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
});
