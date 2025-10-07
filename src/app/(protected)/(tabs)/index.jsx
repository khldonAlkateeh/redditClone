import { ActivityIndicator, FlatList, Text, View } from "react-native";
import PostItem from "../../components/postItem";
import { FlashList } from "@shopify/flash-list";
import { useQuery } from "@tanstack/react-query";
import { getAllPosts } from "../../services/postServices";
import { useSupabase } from "../../lib/supabase";
export default function HomeScreen() {
  const supabase = useSupabase();

  // fetch data from supabase using tanstack
  const { data, error, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["posts"],
    queryFn: () => getAllPosts(supabase),
  });

  if (isLoading) <ActivityIndicator size={"large"} />;

  if (error) return <Text>{error.message}</Text>;
  const posts = data?.data || [];

  return (
    <FlashList
      data={posts}
      onRefresh={refetch}
      refreshing={isFetching}
      renderItem={({ item }) => <PostItem post={item} />}
      ItemSeparatorComponent={() => <View style={{ marginTop: -70 }} />}
    />
  );
}
