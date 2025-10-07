import { Redirect, Stack } from "expo-router";
import { useAuth } from "@clerk/clerk-expo";
import { ActivityIndicator } from "react-native";

export default function AuthRoutesLayout() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) {
    return (
      <ActivityIndicator
        size={"large"}
        className="flex-1 justify-center items-center"
      />
    );
  }
  if (isSignedIn) {
    return <Redirect href={"/"} />;
  }

  return (
    <Stack>
      <Stack.Screen
        name="sign-in"
        options={{
          title: "Sign In",
          headerTitleStyle: {
            fontWeight: "bold",
            color: "black",
          },
          headerTintColor: "black",
        }}
      />
      <Stack.Screen
        name="sign-up"
        options={{
          title: "Sign Up",
          headerTitleStyle: {
            fontWeight: "bold",
            color: "black",
            textAlign: "center",
            backgroundColor: "red",
          },
          headerTintColor: "black",
        }}
      />
    </Stack>
  );
}
