import { View, Text, Image, Pressable } from "react-native";
import { Entypo, Octicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { FlashList } from "@shopify/flash-list";
import { useState } from "react";

export default function CommentListItem({ comment }) {
  const [showReplies, setShowReplies] = useState(false);

  return (
    <View className="px-2 py-2 mt-2 bg-white">
      {/* comment header */}
      <View className="flex-row items-center gap-2">
        <Image
          source={{ uri: comment?.user?.image }}
          className="w-10 h-10 rounded-full"
        />
        <Text>{comment?.user?.name}</Text>
        <Text>{comment?.created_at}</Text>
      </View>
      {/* comment content */}
      <View className="mt-2">
        <Text className="text-lg">{comment?.comment}</Text>
      </View>
      {/* comment actions */}
      <View className="flex-row justify-end gap-3 items-center mt-2">
        <Entypo name="dots-three-horizontal" size={15} color="#737373" />
        <Octicons
          name="reply"
          size={16}
          color="#737373"
          onPress={() => handleReplyPress(comment.id)}
        />
        <MaterialCommunityIcons
          name="trophy-outline"
          size={16}
          color="#737373"
        />
        <MaterialCommunityIcons
          name="arrow-up-bold-outline"
          size={18}
          color="#737373"
        />
        <Text style={{ fontWeight: "500", color: "#737373" }}>
          {comment.upvotes}
        </Text>
        <MaterialCommunityIcons
          name="arrow-down-bold-outline"
          size={18}
          color="#737373"
        />
      </View>
      {/* show replys button */}
      {comment?.replies?.length > 0 && (
        <Pressable
          onPress={() => {
            setShowReplies(!showReplies);
          }}
          className="bg-zinc-300 py-1 items-center rounded-[4px] mt-2"
        >
          <Text className="">Show Replies</Text>
        </Pressable>
      )}
      {showReplies ? (
        <View className="flex-1">
          <FlashList
            data={comment.replies}
            estimatedItemSize={106}
            renderItem={({ item }) => <CommentListItem comment={item} />}
          />
        </View>
      ) : null}
    </View>
  );
}
