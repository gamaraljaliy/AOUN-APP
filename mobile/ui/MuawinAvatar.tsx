import { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Animated, Easing, Platform } from "react-native";
import { Image } from "expo-image";

export type MuawinMood = "idle" | "hover" | "thinking" | "error";
const art = {
  idle: require("../assets/images/muawin-idle.svg"),
  hover: require("../assets/images/muawin-hover.svg"),
  thinking: require("../assets/images/muawin-thinking.svg"),
  error: require("../assets/images/muawin-error.svg"),
};

export function useReducedMotion() {
  // Fail safe until the platform preference is known.
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    if (Platform.OS === "web" && typeof window !== "undefined" && window.matchMedia) {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      const sync = () => setReduced(query.matches);
      sync();
      query.addEventListener("change", sync);
      return () => query.removeEventListener("change", sync);
    }
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (mounted) setReduced(value);
    }).catch(() => {});
    const sub = AccessibilityInfo.addEventListener("reduceMotionChanged", setReduced);
    return () => { mounted = false; sub.remove(); };
  }, []);
  return reduced;
}

export function MuawinAvatar({ size = 64, mood = "idle", reduced = true }: {
  size?: number;
  mood?: MuawinMood;
  reduced?: boolean;
}) {
  const motion = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    motion.stopAnimation();
    motion.setValue(0);
    if (reduced || mood === "idle" || mood === "error") return;
    const native = Platform.OS !== "web";
    const cycle = Animated.sequence([
      Animated.timing(motion, { toValue: 1, duration: 650, easing: Easing.inOut(Easing.sin), useNativeDriver: native, isInteraction: false }),
      Animated.timing(motion, { toValue: 0, duration: 650, easing: Easing.inOut(Easing.sin), useNativeDriver: native, isInteraction: false }),
    ]);
    const animation = mood === "thinking" ? Animated.loop(cycle) : cycle;
    animation.start();
    return () => { animation.stop(); motion.stopAnimation(); motion.setValue(0); };
  }, [mood, reduced, motion]);

  return (
    <Animated.View pointerEvents="none" style={{ width: size, height: size, transform: [
      { translateY: motion.interpolate({ inputRange: [0, 1], outputRange: [0, -3] }) },
      { rotate: motion.interpolate({ inputRange: [0, 1], outputRange: ["0deg", mood === "hover" ? "-5deg" : "0deg"] }) },
    ] }}>
      <Image source={art[mood]} style={{ width: size, height: size }} contentFit="contain" accessible={false} />
    </Animated.View>
  );
}
