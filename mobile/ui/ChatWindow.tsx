import { useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import { Image } from "expo-image";
import { router } from "expo-router";

import { C, T, Btn, Card, Icon } from "./components";
import { muawinAvatar } from "../assets/images/muawin-avatar";
import { useDemo } from "./demo";

import {
  sendMessage,
  type ChatResponse,
} from "../services/assistant";

type Message = {
  role: "user" | "assistant";
  text: string;
  result?: ChatResponse;
};

const welcomeMessage: Message = { role: "assistant", text: "" };
const welcome = {
  ar: "أهلًا! أنا معاون، مساعدك الذكي في عون. كيف أقدر أساعدك في العثور على مكان يناسب احتياجاتك؟",
  en: "Hi! I'm Muawin, your AI accessibility assistant at AOUN. How can I help you find a place that suits your needs?",
};

const suggestionsAr = [
  "أبي مقهى فيه منحدرات",
  "أبي مطعم فيه مواقف مخصصة",
  "أبي مكان فيه مصعد ودورة مياه مهيأة",
  "أبي مكان تتوفر فيه لوحات برايل",
];
const suggestionsEn = [
  "Find a cafe with ramps",
  "Find a restaurant with accessible parking",
  "Find a place with an elevator and accessible restroom",
  "Find a place with Braille signage",
];

export function ChatWindow({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const { lang } = useDemo();
  const isArabic = lang === "ar";
  const name = isArabic ? "معاون" : "Muawin";
  const local = (ar: string, en: string) => isArabic ? ar : en;
  const suggestions = isArabic ? suggestionsAr : suggestionsEn;
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    welcomeMessage,
  ]);

  const scrollRef = useRef<ScrollView>(null);
  const sendingRef = useRef(false);

  function resetChat() {
    if (sendingRef.current) return;

    setMessages([welcomeMessage]);
    setInput("");
  }

  async function send(suggestion?: string) {
    const text = (suggestion ?? input).trim();

    if (!text || sendingRef.current) return;

    sendingRef.current = true;
    setInput("");
    setLoading(true);

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text,
      },
    ]);

    try {
      const result = await sendMessage(text);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: result.message,
          result,
        },
      ]);
    } catch (error) {
      console.error("AOUN Assistant:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: local("تعذّر الاتصال بمعاون. يرجى المحاولة مرة أخرى.", "Could not connect to Muawin. Please try again."),
        },
      ]);
    } finally {
      sendingRef.current = false;
      setLoading(false);
    }
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      onRequestClose={onClose}
    >
      <SafeAreaProvider>
        <SafeAreaView
          style={styles.container}
          edges={["top", "bottom", "left", "right"]}
        >
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={
              Platform.OS === "ios"
                ? "padding"
                : undefined
            }
          >
            {/* Header */}

            <View style={styles.header}>
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel={local("إغلاق المحادثة", "Close chat")}
                style={styles.closeButton}
              >
                <T color="white" size={28}>
                  ×
                </T>
              </Pressable>

              <View style={{ flex: 1 }}>
                <T bold size={24} color="white">
                  {name}
                </T>

                <T size={13} color="white">
                  {local("مساعد عون الذكي", "AOUN AI Assistant")}
                </T>
              </View>

              <View style={styles.headerIcon}>
                <Image source={muawinAvatar} style={styles.headerAvatar} contentFit="contain" accessible={false} />
              </View>
            </View>

            {/* New conversation */}

            <View style={styles.toolbar}>
              <Pressable
                onPress={resetChat}
                disabled={loading}
                accessibilityRole="button"
                accessibilityLabel={local("بدء محادثة جديدة", "Start a new chat")}
                accessibilityState={{
                  disabled: loading,
                }}
                style={[
                  styles.newChatButton,
                  loading && { opacity: 0.4 },
                ]}
              >
                <T bold size={13}>
                  {local("+ محادثة جديدة", "+ New chat")}
                </T>
              </Pressable>

              <View style={styles.status}>
                <View style={styles.statusDot} />

                <T size={12} color={C.muted}>
                  {local("مساعد البحث الذكي", "AI search assistant")}
                </T>
              </View>
            </View>

            {/* Conversation */}

            <ScrollView
              ref={scrollRef}
              style={{ flex: 1 }}
              contentContainerStyle={styles.messages}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              onContentSizeChange={() =>
                scrollRef.current?.scrollToEnd({
                  animated: true,
                })
              }
            >
              {messages.map((message, index) => (
                <View
                  key={index}
                  style={message.role === "assistant" ? [styles.assistantRow, { flexDirection: isArabic ? "row-reverse" : "row" }] : styles.userRow}
                >
                  {message.role === "assistant" && (
                    <Image source={muawinAvatar} style={styles.replyAvatar} contentFit="contain" accessible={false} />
                  )}
                  <View
                  style={[
                    styles.bubble,

                    message.role === "user"
                      ? styles.userBubble
                      : styles.assistantBubble,
                  ]}
                >
                  <T
                    size={16}
                    color={
                      message.role === "user"
                        ? "white"
                        : C.navy
                    }
                  >
                    {index === 0 ? welcome[lang] : message.text}
                  </T>

                  {/* Search results */}

                  {message.result?.places.map((place) => (
                    <Card
                      key={place.id}
                      style={styles.placeCard}
                    >
                      <View style={styles.placeHeader}>
                        {place.photo_path ? (
                          <Image
                            source={{
                              uri: place.photo_path,
                            }}
                            style={styles.placeImage}
                            contentFit="cover"
                            accessibilityLabel={
                              isArabic ? place.name_ar : place.name_en
                            }
                          />
                        ) : (
                          <View
                            style={styles.imagePlaceholder}
                          >
                            <Icon
                              name="building"
                              size={30}
                            />
                          </View>
                        )}

                        <View style={styles.placeInfo}>
                          <T bold size={20}>
                            {isArabic ? place.name_ar : place.name_en}
                          </T>

                          <T
                            size={13}
                            color={C.muted}
                          >
                            {isArabic ? place.category_ar : place.category_en}
                          </T>

                          {place.level === "accessible" && (
                            <View
                              style={[
                                styles.levelBadge,
                                {
                                  backgroundColor:
                                    "#DDF3E5",
                                },
                              ]}
                            >
                              <T
                                bold
                                size={12}
                                color="#246844"
                              >
                                مهيأ
                              </T>
                            </View>
                          )}

                          {place.level ===
                            "partially_accessible" && (
                            <View
                              style={[
                                styles.levelBadge,
                                {
                                  backgroundColor:
                                    "#FFF1CC",
                                },
                              ]}
                            >
                              <T
                                bold
                                size={12}
                                color="#856000"
                              >
                                مهيأ جزئيًا
                              </T>
                            </View>
                          )}

                          {place.level ===
                            "not_accessible" && (
                            <View
                              style={[
                                styles.levelBadge,
                                {
                                  backgroundColor:
                                    "#FCE2E2",
                                },
                              ]}
                            >
                              <T
                                bold
                                size={12}
                                color="#A63232"
                              >
                                غير مهيأ
                              </T>
                            </View>
                          )}
                        </View>
                      </View>

                      {/* Available facilities */}

                      {!!message.result
                        ?.required_facilities.length && (
                        <View
                          style={styles.facilitiesSection}
                        >
                          <T bold size={14}>
                            المرافق المطابقة لطلبك
                          </T>

                          {message.result
                            .required_facilities.map(
                              (facility) => (
                                <View
                                  key={facility}
                                  style={
                                    styles.facilityRow
                                  }
                                >
                                  <View
                                    style={
                                      styles.checkCircle
                                    }
                                  >
                                    <T
                                      bold
                                      center
                                      size={12}
                                      color="#246844"
                                    >
                                      ✓
                                    </T>
                                  </View>

                                  <T size={14}>
                                    {facility}
                                  </T>
                                </View>
                              )
                            )}
                        </View>
                      )}

                      <Btn
                        label={local("عرض تفاصيل المكان", "View place details")}
                        onPress={() => {
                          onClose();

                          router.push(
                            `/live-places/${place.id}`
                          );
                        }}
                      />
                    </Card>
                  ))}
                  </View>
                </View>
              ))}

              {/* Suggested questions */}

              {messages.length === 1 && !loading && (
                <View style={styles.suggestions}>
                  <T
                    bold
                    size={15}
                    color={C.muted}
                  >
                    {local("يمكنك أن تسألني عن", "You can ask me about")}
                  </T>

                  {suggestions.map((suggestion) => (
                    <Pressable
                      key={suggestion}
                      onPress={() => send(suggestion)}
                      accessibilityRole="button"
                      accessibilityLabel={suggestion}
                      style={({ pressed }) => [
                        styles.suggestionCard,
                        pressed && {
                          backgroundColor: C.mint,
                        },
                      ]}
                    >
                      <Icon name="chat" size={20} />

                      <View style={{ flex: 1 }}>
                        <T size={14}>
                          {suggestion}
                        </T>
                      </View>

                      <T bold size={18}>
                        ↖
                      </T>
                    </Pressable>
                  ))}
                </View>
              )}

              {/* Loading */}

              {loading && (
                <View
                  style={styles.loadingBubble}
                  accessibilityLiveRegion="polite"
                >
                  <ActivityIndicator
                    size="small"
                    color={C.navy}
                  />

                  <T size={14}>
                    {local("جارٍ البحث عن الأماكن المناسبة...", "Searching for suitable places...")}
                  </T>
                </View>
              )}
            </ScrollView>

            {/* Message input */}

            <View style={styles.footer}>
              <T
                size={12}
                color={C.muted}
                center
              >
                {local("النتائج تعتمد على بيانات الأماكن المسجلة في عون", "Results are based on recorded place information in AOUN.")}
              </T>

              <View style={styles.inputRow}>
                <Pressable
                  onPress={() => send()}
                  disabled={!input.trim() || loading}
                  accessibilityRole="button"
                  accessibilityLabel={local("إرسال الرسالة", "Send message")}
                  accessibilityState={{
                    disabled:
                      !input.trim() || loading,
                  }}
                  style={[
                    styles.sendButton,

                    (!input.trim() || loading) && {
                      opacity: 0.4,
                    },
                  ]}
                >
                  {loading ? (
                    <ActivityIndicator
                      color="white"
                    />
                  ) : (
                    <T
                      bold
                      center
                      color="white"
                      size={15}
                    >
                      {local("إرسال", "Send")}
                    </T>
                  )}
                </Pressable>

                <TextInput
                  value={input}
                  onChangeText={setInput}
                  placeholder={local("اسأل معاون...", "Ask Muawin...")}
                  accessibilityLabel={local("رسالتك إلى معاون", "Your message to Muawin")}
                  placeholderTextColor={C.muted}
                  maxLength={500}
                  editable={!loading}
                  onSubmitEditing={() => send()}
                  returnKeyType="send"
                  style={[styles.input, { textAlign: isArabic ? "right" : "left" }]}
                />
              </View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  header: {
    backgroundColor: C.navy,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 16,
    gap: 12,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  headerAvatar: {
    width: 60,
    height: 48,
  },
  headerIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: C.mint,
    alignItems: "center",
    justifyContent: "center",
  },

  closeButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.gray,
  },

  newChatButton: {
    backgroundColor: C.soft,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 20,
    minHeight: 44,
    justifyContent: "center",
  },

  status: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 6,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#72B995",
  },

  messages: {
    padding: 16,
    paddingBottom: 24,
    gap: 16,
  },

  assistantRow: {
    alignItems: "flex-start",
    gap: 8,
    alignSelf: "stretch",
  },
  userRow: {
    alignSelf: "stretch",
  },
  replyAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.mint,
  },
  bubble: {
    padding: 14,
    borderRadius: 20,
    maxWidth: "94%",
  },

  userBubble: {
    backgroundColor: C.navy,
    alignSelf: "flex-end",
    borderBottomRightRadius: 5,
  },

  assistantBubble: {
    flexShrink: 1,
    maxWidth: "85%",
    backgroundColor: C.soft,
    alignSelf: "flex-start",
    borderBottomLeftRadius: 5,
    gap: 10,
  },

  placeCard: {
    backgroundColor: "white",
    padding: 12,
    gap: 12,
    marginTop: 4,
    borderRadius: 16,
  },

  placeHeader: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },

  placeImage: {
    width: 86,
    height: 86,
    borderRadius: 12,
    backgroundColor: C.soft,
  },

  imagePlaceholder: {
    width: 86,
    height: 86,
    borderRadius: 12,
    backgroundColor: C.soft,
    alignItems: "center",
    justifyContent: "center",
  },

  placeInfo: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },

  levelBadge: {
    alignSelf: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
  },

  facilitiesSection: {
    borderTopWidth: 1,
    borderTopColor: C.gray,
    paddingTop: 10,
    gap: 8,
  },

  facilityRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 8,
  },

  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#DDF3E5",
    alignItems: "center",
    justifyContent: "center",
  },

  suggestions: {
    gap: 10,
    marginTop: 4,
  },

  suggestionCard: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.gray,
    backgroundColor: "white",
    padding: 14,
    minHeight: 54,
  },

  loadingBubble: {
    flexDirection: "row-reverse",
    alignSelf: "flex-start",
    alignItems: "center",
    backgroundColor: C.soft,
    borderRadius: 18,
    padding: 14,
    gap: 10,
  },

  footer: {
    padding: 12,
    paddingTop: 14,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: C.gray,
    backgroundColor: "white",
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  input: {
    flex: 1,
    minHeight: 50,
    borderRadius: 25,
    backgroundColor: C.soft,
    paddingHorizontal: 18,
    fontFamily: "Plex",
    fontSize: 15,
    color: C.navy,
    textAlign: "right",
  },

  sendButton: {
    minWidth: 70,
    height: 50,
    paddingHorizontal: 12,
    borderRadius: 18,
    backgroundColor: C.navy,
    alignItems: "center",
    justifyContent: "center",
  },
});