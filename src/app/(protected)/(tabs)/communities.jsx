import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "@clerk/clerk-expo";
export default function CommunitiesScreen() {
  const { signOut } = useAuth();
  return (
    <SafeAreaView>
      <Button title="Sign Out" onPress={() => signOut()} />
    </SafeAreaView>
  );
}
