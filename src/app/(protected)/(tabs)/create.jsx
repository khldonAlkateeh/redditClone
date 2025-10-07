import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  Alert,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { AntDesign } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, router } from "expo-router";
import { useGroup } from "../../providers/groupProvider";
import { useState } from "react";
import { set } from "date-fns";
import { useSupabase } from "../../lib/supabase";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useUser } from "@clerk/clerk-expo";
import { addNewPost } from "../../services/postServices";

export default function CreateScreen() {
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");
  const { currentGroup, setCurrentGroup } = useGroup();
  const supabase = useSupabase();
  const { user } = useUser();

  const queryClient = useQueryClient();

  const {
    mutate: addPost,
    data,
    error,
    isPending,
  } = useMutation({
    mutationFn: () => {
      if (!postTitle) throw new Error("please fill the title");
      if (!currentGroup) throw new Error("please select a subreddit");
      return addNewPost(
        supabase,
        postTitle,
        postBody,
        user?.id,
        currentGroup.id
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      handleBack();
    },
    onError: (error) => {
      Alert.alert("Failed to insert post", error.message);
    },
  });

  const handleBack = () => {
    setPostTitle("");
    setPostBody("");
    setCurrentGroup(() => []);
    router.back();
  };

  return (
    <SafeAreaView className="flex-1">
      {/* create post header */}
      <View className="flex-row items-center justify-between px-3 py-3">
        <AntDesign
          name="close"
          size={30}
          color="black"
          onPress={handleBack}
          hitSlop={20}
        />
        <Pressable
          onPress={() => addPost()}
          className="px-4 py-2 bg-blue-800 rounded-full items-center justify-center"
          disabled={isPending}
        >
          <Text className="text-white font-bold">
            {isPending ? "Posting..." : "Post"}
          </Text>
        </Pressable>
      </View>

      <KeyboardAwareScrollView
        bottomOffset={50} // مسافة صغيرة فوق الكيبورد
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* create post community selection */}
        <Link href={"/groupSelector"} asChild>
          <Pressable className="flex-row p-2 ml-3 rounded-full bg-gray-300 gap-2 items-center self-start">
            {/* hide image when currentGroup is empty but show it when there is currentGroup */}
            {currentGroup && (
              <Image
                source={{ uri: currentGroup.image }}
                className="w-6 h-6 object-cover rounded-full"
              />
            )}

            <Text className="font-bold text-lg">
              {currentGroup.length === 0
                ? "Select a Community"
                : currentGroup.name}
            </Text>
            <AntDesign name="down" size={19} color="black" />
          </Pressable>
        </Link>

        {/* create post title */}
        <View className="mt-2">
          <TextInput
            placeholder="Title"
            placeholderTextColor={"gray"}
            className="p-2 font-bold text-3xl text-black"
            scrollEnabled={false}
            multiline
            value={postTitle}
            onChangeText={setPostTitle}
          />
        </View>

        {/* create post body */}

        <TextInput
          placeholder="Body"
          placeholderTextColor={"gray"}
          className="align-top p-2 text-gray-500  font-bold text-xl"
          multiline
          scrollEnabled={false}
          value={postBody}
          onChangeText={setPostBody}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
