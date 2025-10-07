import { Alert, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { formatDistanceToNow } from "date-fns";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Link, router } from "expo-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createVote, deleteVote, myVotes } from "../services/voteService";
import { useSession } from "@clerk/clerk-expo";
import { useSupabase } from "../lib/supabase";

export default function PostItem({ post, isDetailedPost }) {
  if (!post) return null;

  const getRelativeTime = (date) => {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  };
  const shouldShowImage = isDetailedPost || post?.image;
  const shouldShowDescription = isDetailedPost || !post?.image;
  const supabase = useSupabase();
  const { session } = useSession();

  // useQuery({ queryKey: ["posts", post.id] , queryFn:});
  const queryClient = useQueryClient();

  const { mutate: vote } = useMutation({
    mutationFn: (value) => {
      createVote(session.user.id, post.id, value, supabase);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (error) => {
      Alert.alert("Failed to insert post", error.message);
    },
  });

  const { data, error } = useQuery({
    queryKey: ["posts", post.id, "myVotes"],
    queryFn: () => {
      return myVotes(session.user.id, post.id, supabase);
    },
  });

  const isUpvote = data?.[0]?.value === 1;
  const isDownVote = data?.[0]?.value === -1;

  return (
    <SafeAreaView className={isDetailedPost ? "bg-white" : ""}>
      <Link href={`/post/${post?.id}`} asChild>
        <Pressable className="px-2 border-b border-gray-300 pb-3 mt-3">
          {/* post header */}
          <View className="flex-row items-center justify-between">
            <View className="flex-row gap-2">
              <Image
                source={{ uri: post?.group?.image }}
                className="w-8 h-8 object-cover rounded-full"
              />
              <View>
                <Text className="text-black text-lg ">{post?.group?.name}</Text>
                {isDetailedPost && (
                  <Text className="text-gray-600 text-sm">
                    {post?.user_id?.name}
                  </Text>
                )}
              </View>
              <Text className="text-gray-800 text-sm">
                {getRelativeTime(post?.created_at)}
              </Text>
            </View>

            <View className="px-3 py-1 bg-blue-800 rounded-full items-center justify-center">
              <Text className="text-white font-bold">Join</Text>
            </View>
          </View>
          {/* post title */}
          <View>
            <Text className="text-black text-2xl font-bold">{post?.title}</Text>
          </View>

          {/* post image */}
          {shouldShowImage && post?.image && (
            <View>
              <Image
                source={{ uri: post?.image }}
                className="w-full aspect-[4/3] object-cover rounded-3xl"
              />
            </View>
          )}
          {/* post description */}
          {shouldShowDescription && post.description && (
            <View>
              <Text numberOfLines={4} className="text-black font-lg mt-2">
                {post?.description}
              </Text>
            </View>
          )}

          {/* post buttons */}
          <View className="mt-2">
            <View className="flex-row justify-between items-center py-2">
              <View className="flex-row gap-6 flex-1 items-center">
                <View className="flex-row items-center bg-gray-100 rounded-full px-2 py-1 border border-gray-300">
                  <MaterialCommunityIcons
                    name={isUpvote ? "arrow-up-bold" : "arrow-up-bold-outline"}
                    size={24}
                    color={isUpvote ? "red" : "black"}
                    onPress={() => {
                      if (isUpvote) {
                        vote(0);
                      } else {
                        vote(1);
                      }
                    }}
                  />
                  <Text className="text-black font-bold text-lg border-r border-gray-300 pr-2 ml-0.5">
                    {post.upvotes?.[0]?.sum ?? 0}
                  </Text>
                  <MaterialCommunityIcons
                    name={
                      isDownVote ? "arrow-down-bold" : "arrow-down-bold-outline"
                    }
                    size={24}
                    color={isDownVote ? "red" : "black"}
                    className="ml-2"
                    onPress={() => {
                      if (isDownVote) {
                        vote(0);
                      } else {
                        vote(-1);
                      }
                    }}
                  />
                </View>
                <View className="flex-row items-center gap-2 bg-gray-100 rounded-full px-2 py-1 border border-gray-300">
                  <MaterialCommunityIcons
                    name="comment-outline"
                    size={24}
                    color="black"
                  />
                  <Text className="text-black font-bold text-lg">
                    {post.nr_of_comments}
                  </Text>
                </View>
              </View>
              <View className="flex-row items-center gap-3">
                <View className="bg-gray-100 rounded-full px-2 py-1 border border-gray-300">
                  <MaterialCommunityIcons
                    name="trophy-outline"
                    size={19}
                    color="black"
                  />
                </View>
                <View className="bg-gray-100 rounded-full px-2 py-1 border border-gray-300">
                  <MaterialCommunityIcons
                    name="share-outline"
                    size={24}
                    color="black"
                  />
                </View>
              </View>
            </View>
          </View>
        </Pressable>
      </Link>
    </SafeAreaView>
  );
}
