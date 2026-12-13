import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Stack, useLocalSearchParams } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import * as Haptics from "expo-haptics";
import { File, Paths } from "expo-file-system";
import { Bubble } from "@/components/Bubble";
import { CONTACTS } from "@/data/contacts";
import { useTheme } from "@/context/ThemeContext";
import type { Message } from "@/types/message";

type ConversationMessage = Message & { mine: boolean };

const START_MESSAGES: ConversationMessage[] = [
  { id: "1", kind: "text", text: "Hi!", mine: false },
  { id: "2", kind: "text", text: "Hello Awa 👋", mine: true },
  { id: "3", kind: "text", text: "Ready for the lab?", mine: false },
];

function triggerSendHaptic() {
  if (Platform.OS === "web") return;
  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

export default function Chat() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const contact = CONTACTS.find((item) => item.id === id);
  const { colors } = useTheme();
  const [messages, setMessages] =
    useState<ConversationMessage[]>(START_MESSAGES);
  const [draft, setDraft] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [showSettingsButton, setShowSettingsButton] = useState(false);
  const [locating, setLocating] = useState(false);
  const [messagesLoaded, setMessagesLoaded] = useState(false);
  const messagesFileName = `daust-messenger-messages-${id ?? "default"}.json`;

  useEffect(() => {
    if (Platform.OS === "web") {
      setMessagesLoaded(true);
      return;
    }

    async function loadMessages() {
      try {
        const messagesFile = new File(Paths.document, messagesFileName);
        if (messagesFile.exists) {
          const saved = JSON.parse(
            await messagesFile.text()
          ) as ConversationMessage[];
          if (Array.isArray(saved)) setMessages(saved);
        }
      } catch (error) {
        console.error("Could not load saved messages.", error);
      } finally {
        setMessagesLoaded(true);
      }
    }
    void loadMessages();
  }, [messagesFileName]);

  useEffect(() => {
    if (!messagesLoaded || Platform.OS === "web") return;
    try {
      const messagesFile = new File(Paths.document, messagesFileName);
      messagesFile.write(JSON.stringify(messages));
    } catch (error) {
      console.error("Could not save messages.", error);
    }
  }, [messages, messagesLoaded, messagesFileName]);

  async function pickPhoto() {
    setNotice(null);
    setShowSettingsButton(false);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 0.7,
      });
      if (!result.canceled && result.assets[0]) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Could not open the photo library.", error);
      setNotice("Could not open the photo library. Please try again.");
    }
  }

  async function takePhoto() {
    setNotice(null);
    setShowSettingsButton(false);
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        setNotice(
          permission.canAskAgain
            ? "Camera access is needed to take a photo."
            : "Camera access is off. Open Settings to allow camera access."
        );
        setShowSettingsButton(!permission.canAskAgain);
        return;
      }
      const result = await ImagePicker.launchCameraAsync({ quality: 0.7 });
      if (!result.canceled && result.assets[0]) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Could not take a photo.", error);
      setNotice("Could not open the camera. Please try again.");
    }
  }

  async function shareLocation() {
    if (locating) return;
    setNotice(null);
    setShowSettingsButton(false);

    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        setNotice(
          permission.canAskAgain
            ? "Location access is needed to share your position."
            : "Location access is off. Open Settings to allow location access."
        );
        setShowSettingsButton(!permission.canAskAgain);
        return;
      }

      setLocating(true);
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      const approximate =
        permission.android?.accuracy === "coarse" ||
        permission.ios?.accuracy === "reduced";

      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-${Math.random()}`,
          kind: "location",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          approximate,
          mine: true,
        },
      ]);
      triggerSendHaptic();
    } catch (error) {
      console.error("Could not find position.", error);
      setNotice(
        "Could not find your position. Make sure location services are enabled."
      );
    } finally {
      setLocating(false);
    }
  }

  async function openAppSettings() {
    try {
      await Linking.openSettings();
    } catch (error) {
      console.error("Could not open app settings.", error);
      setNotice("Could not open Settings. Please open your device settings.");
      setShowSettingsButton(false);
    }
  }

  async function keepPhoto(tempUri: string): Promise<string> {
    if (Platform.OS === "web") return tempUri;

    const source = new File(tempUri);
    const extension = source.extension || ".jpg";
    const destination = new File(
      Paths.document,
      `photo-${Date.now()}-${Math.random().toString(36).slice(2)}${extension}`
    );
    await source.copy(destination);
    return destination.uri;
  }

  async function sendPhoto() {
    if (!photoUri) return;
    try {
      const uri = await keepPhoto(photoUri);
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-${Math.random()}`,
          kind: "photo",
          uri,
          mine: true,
        },
      ]);
      setPhotoUri(null);
      triggerSendHaptic();
    } catch (error) {
      console.error("Could not save the photo.", error);
      setNotice("Could not save the photo. Please try again.");
    }
  }

  function sendText() {
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [
      ...current,
      { id: `${Date.now()}-${Math.random()}`, kind: "text", text, mine: true },
    ]);
    setDraft("");
    triggerSendHaptic();
  }

  function handleSend() {
    if (photoUri) void sendPhoto();
    else sendText();
  }

  return (
    <SafeAreaView
      edges={["bottom"]}
      style={[styles.safeArea, { backgroundColor: colors.card }]}
    >
      <Stack.Screen options={{ title: contact?.name ?? "Conversation" }} />
      <FlatList
        data={messages}
        keyExtractor={(message) => message.id}
        renderItem={({ item }) => <Bubble message={item} mine={item.mine} />}
        ListHeaderComponent={
          <Text style={[styles.dateLabel, { color: colors.muted }]}>Today</Text>
        }
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.muted }]}>
            No messages yet. Say hello.
          </Text>
        }
        style={[styles.messages, { backgroundColor: colors.surface }]}
        contentContainerStyle={{ paddingVertical: 8 }}
      />

      {photoUri && (
        <View style={[styles.preview, { backgroundColor: colors.card }]}>
          <Image source={{ uri: photoUri }} style={styles.previewImage} />
          <Pressable
            accessibilityRole="button"
            onPress={() => setPhotoUri(null)}
          >
            <Text style={[styles.removeLabel, { color: colors.primary }]}>
              Remove
            </Text>
          </Pressable>
        </View>
      )}

      {notice && (
        <View style={[styles.noticeRow, { backgroundColor: colors.card }]}>
          <Text style={[styles.notice, { color: colors.danger }]}>
            {notice}
          </Text>
          {showSettingsButton && (
            <Pressable accessibilityRole="button" onPress={openAppSettings}>
              <Text style={[styles.settingsLabel, { color: colors.primary }]}>
                Open Settings
              </Text>
            </Pressable>
          )}
        </View>
      )}

      <View
        style={[
          styles.footer,
          { borderTopColor: colors.border, backgroundColor: colors.card },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Attach a photo"
          onPress={pickPhoto}
        >
          <Text style={styles.iconLabel}>📎</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Take a photo"
          onPress={takePhoto}
        >
          <Text style={styles.iconLabel}>📷</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Share your location"
          onPress={shareLocation}
          disabled={locating}
          style={[styles.locationButton, locating && styles.disabledButton]}
        >
          {locating ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <Text style={styles.iconLabel}>📍</Text>
          )}
        </Pressable>
        <TextInput
          style={[
            styles.input,
            {
              borderColor: colors.inputBorder,
              color: colors.text,
              backgroundColor: colors.background,
            },
          ]}
          placeholder="Write a message…"
          placeholderTextColor={colors.muted}
          value={draft}
          onChangeText={setDraft}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={photoUri ? "Send photo" : "Send message"}
          style={[styles.send, { backgroundColor: colors.primary }]}
          onPress={handleSend}
        >
          <Text style={[styles.sendLabel, { color: colors.primaryText }]}>
            ➤
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  messages: { flex: 1 },
  dateLabel: { textAlign: "center", fontSize: 12, paddingBottom: 8 },
  empty: { textAlign: "center", paddingVertical: 32 },
  preview: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 12,
  },
  previewImage: { width: 88, height: 88, borderRadius: 8 },
  removeLabel: { fontWeight: "600" },
  noticeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingBottom: 6,
    gap: 8,
  },
  notice: { flex: 1 },
  settingsLabel: { fontWeight: "600" },
  iconLabel: { fontSize: 20 },
  locationButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  disabledButton: { opacity: 0.5 },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    gap: 8,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    height: 40,
  },
  send: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  sendLabel: { fontSize: 16 },
});
