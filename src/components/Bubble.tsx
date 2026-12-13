import { Linking, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import type { Message } from "@/types/message";
import { useTheme } from "@/context/ThemeContext";

async function openInMaps(latitude: number, longitude: number) {
  const fallbackUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
  const url = Platform.select({
    ios: `maps:0,0?q=${latitude},${longitude}`,
    android: `geo:${latitude},${longitude}?q=${latitude},${longitude}`,
    default: fallbackUrl,
  });

  try {
    await Linking.openURL(url);
  } catch {
    await Linking.openURL(fallbackUrl);
  }
}

export function Bubble({
  message,
  mine,
}: {
  message: Message;
  mine?: boolean;
}) {
  const { colors } = useTheme();
  const bubbleColor = mine ? colors.primary : colors.bubbleOther;
  const textColor = mine ? colors.primaryText : colors.bubbleOtherText;

  let content;
  switch (message.kind) {
    case "text":
      content = <Text style={{ color: textColor }}>{message.text}</Text>;
      break;
    case "photo":
      content = (
        <Image
          source={{ uri: message.uri }}
          style={styles.photo}
          contentFit="cover"
        />
      );
      break;
    case "location":
      content = (
        <Pressable
          accessibilityRole="link"
          accessibilityLabel="Open shared location in Maps"
          onPress={() => void openInMaps(message.latitude, message.longitude)}
        >
          <Text style={[styles.locationTitle, { color: textColor }]}>
            📍 Location{message.approximate ? " (approximate)" : ""}
          </Text>
          <Text style={[styles.locationCoords, { color: textColor }]}>
            {message.latitude.toFixed(4)}, {message.longitude.toFixed(4)}
          </Text>
          <Text style={[styles.locationHint, { color: textColor }]}>
            Tap to open in Maps
          </Text>
        </Pressable>
      );
      break;
  }

  return (
    <View
      style={[
        styles.bubble,
        { backgroundColor: bubbleColor },
        mine && styles.bubbleMine,
      ]}
    >
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    alignSelf: "flex-start",
    padding: 10,
    borderRadius: 14,
    maxWidth: "75%",
    margin: 8,
  },
  bubbleMine: {
    alignSelf: "flex-end",
  },
  photo: { width: 200, height: 200, borderRadius: 8 },
  locationTitle: { fontWeight: "600", fontSize: 15 },
  locationCoords: { fontSize: 12, opacity: 0.85, marginTop: 2 },
  locationHint: { fontSize: 12, textDecorationLine: "underline", marginTop: 4 },
});
