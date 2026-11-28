import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  View,
} from "react-native";

import { usePathname } from "expo-router";
import { useSafeAreaInsets } from
  "react-native-safe-area-context";

import { MuawinAvatar, useReducedMotion } from "./MuawinAvatar";
import { C } from "./components";
import { ChatWindow } from "./ChatWindow";
import { useDemo } from "./demo";

export function ChatBubble() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [motionOff, setMotionOff] = useState(false);
  const systemReduced = useReducedMotion();
  const reduced = systemReduced || motionOff;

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
            style={({ pressed }) => [styles.button, (focused || hovered) && styles.active, pressed && styles.pressed]}
            onHoverIn={() => setHovered(true)}
            onHoverOut={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onPress={() => { setHovered(false); setVisible(true); }}
            accessibilityRole="button"
            accessibilityLabel={
              isArabic
                ? "فتح المحادثة مع معاون"
                : "Chat with Muawin"
            }
          >
            <MuawinAvatar size={76} mood={!reduced && (hovered || focused) ? "hover" : "idle"} reduced={reduced} />
          </Pressable>
        </View>
      )}

      <ChatWindow
        visible={visible && showBubble}
        onClose={() => setVisible(false)}
        reduced={reduced}
        motionOff={motionOff}
        systemReduced={systemReduced}
        onToggleMotion={() => setMotionOff(value => !value)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    zIndex: 999,
  },

  active: { borderColor: C.navy, backgroundColor: "#E5DEF9", borderWidth: 3 },
  pressed: { opacity: 0.85 },
  button: {
    width: 88,
    height: 88,
    borderRadius: 44,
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