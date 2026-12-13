import { Stack } from "expo-router";
import { DrawerToggleButton } from "expo-router/drawer";
import { useTheme } from "@/context/ThemeContext";

export const unstable_settings = { initialRouteName: "index" };

export default function ContactsLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerTitleStyle: { color: colors.text },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Contacts",
          headerLeft: () => <DrawerToggleButton tintColor={colors.text} />,
        }}
      />
      <Stack.Screen name="[id]" options={{ title: "Contact" }} />
      <Stack.Screen name="chat" options={{ title: "Conversation" }} />
    </Stack>
  );
}
