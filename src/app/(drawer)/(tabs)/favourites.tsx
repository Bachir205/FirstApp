import { FlatList, Pressable, Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { ContactRow } from "@/components/ContactRow";
import { CONTACTS } from "@/data/contacts";
import { useFavourites } from "@/context/FavouritesContext";
import { useTheme } from "@/context/ThemeContext";

export default function Favourites() {
  const { ids, clear } = useFavourites();
  const { colors } = useTheme();
  const favourites = CONTACTS.filter((c) => ids.includes(c.id));

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      data={favourites}
      keyExtractor={(c) => c.id}
      renderItem={({ item }) => (
        <Link
          href={{ pathname: "/contacts/[id]", params: { id: item.id } }}
          asChild
        >
          <Pressable>
            <ContactRow contact={item} favourite />
          </Pressable>
        </Link>
      )}
      ListHeaderComponent={
        favourites.length > 0 ? (
          <View style={styles.headerRow}>
            <Text style={[styles.count, { color: colors.muted }]}>
              {favourites.length} favourite(s)
            </Text>
            <Pressable accessibilityRole="button" onPress={clear}>
              <Text style={[styles.action, { color: colors.primary }]}>
                Clear all
              </Text>
            </Pressable>
          </View>
        ) : null
      }
      ItemSeparatorComponent={() => (
        <View style={[styles.separator, { backgroundColor: colors.border }]} />
      )}
      ListEmptyComponent={
        <Text style={[styles.empty, { color: colors.muted }]}>
          No favourites yet. Open a contact and tap ☆.
        </Text>
      }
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
  count: { fontSize: 14 },
  action: { fontWeight: "600" },
  separator: { height: 1 },
  empty: { textAlign: "center", paddingVertical: 32 },
});
