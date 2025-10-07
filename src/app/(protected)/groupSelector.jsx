import {
  Image,
  Text,
  TextInput,
  View,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import GroupItem from "../components/groupItem";
import { useState } from "react";
import { router } from "expo-router";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getAllGroups } from "../services/groupService";
import { useSupabase } from "../lib/supabase";

export default function GroupSelectingScreen() {
  const [searchTerm, setSearchTerm] = useState("");
  const supabase = useSupabase();

  const {
    data: groups,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["groups", searchTerm],
    queryFn: () => getAllGroups(searchTerm, supabase),
    staleTime: 10000,
    placeholderData: (prev) => prev,
  });

  if (isLoading)
    return (
      <ActivityIndicator
        size={"large"}
        className="flex-1 justify-center items-center"
      />
    );
  if (error) return <Text>There was an error fetching the data</Text>;
  if (!groups) return <Text>There was no groups</Text>;

  return (
    <SafeAreaView>
      {/* group selector header */}
      <View className="flex-row items-center px-3">
        <AntDesign
          name="close"
          size={30}
          color="black"
          onPress={() => router.back()}
          hitSlop={20}
        />
        <Text className=" flex-1 text-center mr-4 text-xl font-bold">
          Post To
        </Text>
      </View>

      {/* group selector search input */}
      <View className="px-3 mx-3 mt-5 gap-1 rounded-xl flex-row items-center bg-gray-300 p-2">
        <AntDesign name="search1" size={16} color="gray" />
        <TextInput
          placeholder="Search for a community"
          className="flex-1"
          placeholderTextColor={"gray"}
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>
      {/* group selector list of groups */}
      <View className="mt-4">
        {/* flat list */}
        <FlatList
          data={groups}
          renderItem={({ item }) => <GroupItem group={item} />}
          keyExtractor={(item) => item.id}
        />
        {/* Render list of groups here */}
      </View>
    </SafeAreaView>
  );
}
