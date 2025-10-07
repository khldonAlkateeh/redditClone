import { useSignIn } from "@clerk/clerk-expo";
import { Link, useRouter } from "expo-router";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import React from "react";

export default function Page() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");

  // Handle the submission of the sign-in form
  const onSignInPress = async () => {
    if (!isLoaded) return;

    // Start the sign-in process using the email and password provided
    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      // If sign-in process is complete, set the created session as active
      // and redirect the user
      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        router.replace("/");
      } else {
        // If the status isn't complete, check why. User might need to
        // complete further steps.
        console.error(JSON.stringify(signInAttempt, null, 2));
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    }
  };

  return (
    <View className="flex-1 bg-white p-8">
      <View className="flex-1 justify-center">
        <Text className="text-4xl font-bold mb-8 text-gray-900 text-center">
          Welcome back
        </Text>

        <View className="space-y-4 gap-4">
          <TextInput
            className="w-full p-4 border rounded-xl bg-gray-50 text-gray-900"
            autoCapitalize="none"
            value={emailAddress}
            placeholder="Email address"
            onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
          />

          <TextInput
            className="w-full p-4 rounded-xl border bg-gray-50 text-gray-900"
            value={password}
            placeholder="Password"
            secureTextEntry={true}
            onChangeText={(password) => setPassword(password)}
          />

          <TouchableOpacity
            className="w-full bg-black py-4 rounded-xl shadow-sm mt-4"
            onPress={onSignInPress}
          >
            <Text className="text-white text-center font-semibold text-lg">
              Sign in
            </Text>
          </TouchableOpacity>

          <View className="flex-row justify-center items-center mt-6 space-x-1">
            <Text className="text-gray-500">New here? </Text>
            <Link href="/sign-up">
              <Text className="text-black font-semibold">Create account</Text>
            </Link>
          </View>
        </View>
      </View>
    </View>
  );
}
