import { createContext, useContext } from "react";

export const AppStateContext = createContext<{
  isLoggedIn: boolean;
  isOnboarded: boolean;
  setAppState: (state: { isLoggedIn: boolean; isOnboarded: boolean }) => void;
} | null>(null);

export default function useAppState() {
  const appState = useContext(AppStateContext);

  if (!appState) {
    throw new Error("useAppState must be used within an AppStateProvider");
  }

  return appState;
}
