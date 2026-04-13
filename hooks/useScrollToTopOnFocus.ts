import { useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { useScrollToTop } from "@react-navigation/native";
import type { RefObject } from "react";
import type { ScrollView } from "react-native";

export const useScrollToTopOnFocus = (
  ref: RefObject<ScrollView | null> // ✅ FIXED
): void => {
  // ✅ tab re-tap
  useScrollToTop(ref);

  // ✅ screen focus
  useFocusEffect(
    useCallback(() => {
      ref.current?.scrollTo({
        y: 0,
        animated: false,
      });
    }, [ref])
  );
};