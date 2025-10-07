import { useLocalSearchParams } from "expo-router/build/hooks";
import {
  View,
  Text,
  ActivityIndicator,
  Pressable,
  Alert,
  TextInput,
} from "react-native";
import PostItem from "../../components/postItem";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import AntDesign from "@expo/vector-icons/AntDesign";
import { deletePostById, getPostById } from "../../services/postServices";
import { useSupabase } from "../../lib/supabase";
import { router, Stack } from "expo-router";
import CommentListItem from "../../components/commentListItem";
import comments from "../../../../assets/data/comments.json";
import { FlashList } from "@shopify/flash-list";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";

export default function DetailedPost() {
  const { id } = useLocalSearchParams();
  const supabase = useSupabase();
  const insets = useSafeAreaInsets();
  const queryClient = useQueryClient();
  const [isInputFocused, setIsInputFocused] = useState(false);
  const { data, error, isLoading } = useQuery({
    queryKey: ["posts", id],
    queryFn: () => getPostById(id, supabase),
    staleTime: 3000,
  });

  const { mutate: deletePost } = useMutation({
    mutationFn: () => deletePostById(id, supabase),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      router.back();
    },
    onError: (error) => {
      Alert.alert("couldnt delete the post", error.message);
    },
  });
  if (isLoading) {
    return (
      <ActivityIndicator
        className="flex-1 justify-center items-center"
        size={"large"}
      />
    );
  }
  if (error) {
    return <Text>error: {error.message}</Text>;
  }
  if (!data) {
    return <Text>the post wasnot found</Text>;
  }

  return (
    <View className="flex-1">
      <Stack.Screen
        options={{
          headerRight: () => (
            <Pressable onPress={() => deletePost()}>
              <AntDesign name="delete" size={24} color="black" />
            </Pressable>
          ),
        }}
      />

      <FlashList
        className="bg-zinc-300"
        data={comments}
        renderItem={({ item }) => <CommentListItem comment={item} />}
        ListHeaderComponent={<PostItem post={data} isDetailedPost />}
      />
      {/* comment input */}
      <View className="bg-white px-2" style={{ paddingBottom: insets.bottom }}>
        <TextInput
          placeholder="join the conversation"
          placeholderTextColor={"black"}
          className="bg-zinc-200 text-center rounded-md text-black border-1 border-gray-600"
          multiline
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => setIsInputFocused(false)}
        />
        {isInputFocused && (
          <Pressable className="px-4 py-2 ml-auto mt-3 bg-blue-800 rounded-full items-center justify-center">
            <Text className="text-white font-bold">Reply</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
