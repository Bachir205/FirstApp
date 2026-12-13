import { Tabs } from "expo-router";
import { DrawerToggleButton } from "expo-router/drawer";
import { FavouritesProvider } from "@/context/FavouritesContext";
import { useTheme } from "@/context/ThemeContext";

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <FavouritesProvider>
      <Tabs
        screenOptions={{
          headerLeft: () => <DrawerToggleButton tintColor={colors.text} />,
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          headerTitleStyle: { color: colors.text },
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.muted,
          sceneStyle: { backgroundColor: colors.background },
        }}
      >
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="favourites" options={{ title: "Favourites" }} />
        <Tabs.Screen
          name="contacts"
          options={{ title: "Contacts", headerShown: false }}
        />
      </Tabs>
    </FavouritesProvider>
  );
}
