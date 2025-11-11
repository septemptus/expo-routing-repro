import { AppStateContext } from "@/hooks/use-app-state";
import { Stack } from "expo-router";
import { useState } from "react";
import "react-native-reanimated";

export default function RootLayout() {
  const [{ isLoggedIn, isOnboarded }, setAppState] = useState({
    isLoggedIn: false,
    isOnboarded: false,
  });

  return (
    <AppStateContext.Provider value={{ isLoggedIn, isOnboarded, setAppState }}>
      <Stack>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Protected guard={isOnboarded}>
            <Stack.Screen name="dashboard" />
          </Stack.Protected>
          <Stack.Screen name="onboarding" />
        </Stack.Protected>
        <Stack.Screen name="index" />
      </Stack>
    </AppStateContext.Provider>
  );
}
