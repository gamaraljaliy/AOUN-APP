import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { usePathname } from "expo-router";
import { useSafeAreaInsets } from
  "react-native-safe-area-context";

import { Image } from "expo-image";
import { muawinAvatar } from "../assets/images/muawin-avatar";
import { C } from "./components";
import { ChatWindow } from "./ChatWindow";
import { useDemo } from "./demo";

export function ChatBubble() {
  const [visible, setVisible] = useState(false);

  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { lang } = useDemo();

  const isArabic = lang === "ar";

  const allowedScreens = [
    "/home",
    "/search",
    "/nearby",
    "/favorites",
  ];

  const showBubble =
    allowedScreens.includes(pathname) ||
    pathname.startsWith("/live-places/");

  return (
    <>
      {showBubble && (
        <View
          style={[
            styles.container,
            {
              bottom: 85 + insets.bottom,
            },
            isArabic
              ? { right: 20 }
              : { left: 20 },
          ]}
        >
          <Pressable
            style={styles.button}
            onPress={() => setVisible(true)}
            accessibilityRole="button"
            accessibilityLabel={
              isArabic
                ? "فتح المحادثة مع معاون"
                : "Chat with Muawin"
            }
          >
            <Image
              source={muawinAvatar}
              style={styles.avatar}
              contentFit="contain"
              accessible={false}
            />
          </Pressable>
        </View>
      )}

      <ChatWindow
        visible={visible && showBubble}
        onClose={() => setVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    zIndex: 999,
  },

  avatar: {
    width: 70,
    height: 58,
  },
  button: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: C.mint,
    borderWidth: 2,
    borderColor: C.navy,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 8,
  },
});