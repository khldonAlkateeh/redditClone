import * as React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { useSignUp } from "@clerk/clerk-expo";
import { Link, useRouter } from "expo-router";

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [username, setUsername] = React.useState("");
  const [emailAddress, setEmailAddress] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [pendingVerification, setPendingVerification] = React.useState(false);
  const [code, setCode] = React.useState("");

  // Handle submission of sign-up form
  const onSignUpPress = async () => {
    if (!isLoaded) return;

    // Start sign-up process using email and password provided
    try {
      await signUp.create({
        username,
        emailAddress,
        password,
      });

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      // Set 'pendingVerification' to true to display second form
      // and capture OTP code
      setPendingVerification(true);
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    }
  };

  // Handle submission of verification form
  const onVerifyPress = async () => {
    if (!isLoaded) return;

    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      // If verification was completed, set the session to active
      // and redirect the user
      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace("/");
      } else {
        // If the status is not complete, check why. User may need to
        // complete further steps.
        console.error(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    }
  };

  if (pendingVerification) {
    return (
      <View className="flex-1 bg-white p-8">
        <View className="flex-1 justify-center">
          <Text className="text-4xl font-bold mb-8 text-gray-900">
            Verify email
          </Text>

          <View className="space-y-4">
            <TextInput
              className="w-full p-4 border rounded-xl bg-gray-50 text-gray-900"
              value={code}
              placeholder="Enter verification code"
              onChangeText={(code) => setCode(code)}
            />

            <TouchableOpacity
              className="w-full bg-black py-4 rounded-xl shadow-sm"
              onPress={onVerifyPress}
            >
              <Text className="text-white text-center font-semibold text-lg">
                Verify
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white p-8">
      <View className="flex-1 justify-center">
        <Text className="text-4xl font-bold mb-8 text-gray-900 text-center">
          Create account
        </Text>

        <View className="gap-4">
          <TextInput
            className="w-full p-4 rounded-xl border bg-gray-50 text-gray-900"
            autoCapitalize="none"
            value={username}
            placeholder="Username"
            onChangeText={(username) => setUsername(username)}
          />

          <TextInput
            className="w-full p-4 rounded-xl border bg-gray-50 text-gray-900"
            autoCapitalize="none"
            value={emailAddress}
            placeholder="Email address"
            onChangeText={(email) => setEmailAddress(email)}
          />

          <TextInput
            className="w-full p-4 rounded-xl bg-gray-50 text-gray-900"
            value={password}
            placeholder="Password"
            secureTextEntry={true}
            onChangeText={(password) => setPassword(password)}
          />

          <TouchableOpacity
            className="w-full bg-black py-4 rounded-xl"
            onPress={onSignUpPress}
          >
            <Text className="text-white text-center font-semibold text-lg">
              Sign up
            </Text>
          </TouchableOpacity>

          <View className="flex-row justify-center items-center mt-6 space-x-1">
            <Text className="text-gray-500">Have an account? </Text>
            <Link href="/sign-in">
              <Text className="text-black font-semibold">Sign in</Text>
            </Link>
          </View>
        </View>
      </View>
    </View>
  );
}
