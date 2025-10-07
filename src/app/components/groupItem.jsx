import { router } from "expo-router";
import { Text, View, Image, Pressable } from "react-native";
import { useGroup } from "../providers/groupProvider";
export default function GroupItem({ group }) {
  const { setCurrentGroup } = useGroup();

  const handleSelectedGroup = () => {
    setCurrentGroup(group);
    router.back();
  };

  return (
    <Pressable
      onPress={handleSelectedGroup}
      className="p-2 mb-2 flex-row gap-2 items-center mx-3"
    >
      {/* group image */}
      <Image source={{ uri: group.image }} className="w-12 h-12 rounded-full" />
      <Text className="text-xl font-semibold">{group.name}</Text>
    </Pressable>
  );
}
