import { Redirect, router, Stack } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";
import { ActivityIndicator, Text, View } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useQuery } from "@tanstack/react-query";

export default function ProtectedLayout() {
  const { isSignedIn, isLoaded } = useAuth();
  if (isSignedIn == undefined) {
    return (
      <ActivityIndicator
        size="large"
        className="flex-1 justify-center items-center"
      />
    );
  }
  if (!isSignedIn) {
    return <Redirect href="/sign-in" />;
  }

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="post/[id]"
        options={{
          headerTitle: "",
          headerLeft: () => (
            <AntDesign
              name="close"
              size={30}
              color="black"
              onPress={() => router.back()}
              hitSlop={30}
            />
          ),

          headerBackTitleVisible: false,
        }}
      />
      <Stack.Screen
        name="groupSelector"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
