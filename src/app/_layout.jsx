import "../../global.css";
import { ThemeProvider, DarkTheme } from "@react-navigation/native";
import { Stack } from "expo-router";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { KeyboardProvider } from "react-native-keyboard-controller";
import GroupProvider from "./providers/groupProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();
const MyCustomDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,

    background: "white",
    card: "white",
  },
};
export default function RootLayout() {
  return (
    <ThemeProvider value={MyCustomDarkTheme}>
      <ClerkProvider tokenCache={tokenCache}>
        <KeyboardProvider>
          <QueryClientProvider client={queryClient}>
            <GroupProvider>
              <Stack screenOptions={{ headerShown: false }} />
            </GroupProvider>
          </QueryClientProvider>
        </KeyboardProvider>
      </ClerkProvider>
    </ThemeProvider>
  );
}
