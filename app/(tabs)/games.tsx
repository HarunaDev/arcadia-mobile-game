// import { Link } from "expo-router";
import type { JSX } from "react";
import { useRef } from "react";
import {
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useScrollToTopOnFocus } from "../../hooks/useScrollToTopOnFocus";

interface Game {
  id: string;
  title: string;
  rating: number;
  players: string;
  tag: string;
}

const games: Game[] = [
  {
    id: "1",
    title: "Cyber Revenant",
    rating: 4.8,
    players: "12k players",
    tag: "Action",
  },
  {
    id: "2",
    title: "Ether Realm",
    rating: 4.6,
    players: "8k players",
    tag: "RPG",
  },
  {
    id: "3",
    title: "Neon Cube",
    rating: 4.5,
    players: "5k players",
    tag: "Puzzle",
  },
];

export default function Games(): JSX.Element {
  const scrollRef = useRef<ScrollView>(null);

  // ✅ Just call the hook
  useScrollToTopOnFocus(scrollRef);
  return (
    <ScrollView className="flex-1 bg-[#0B0F2A] px-4 pt-8" ref={scrollRef}>
      {/* Header */}
      {/* <Text className="text-white text-lg font-bold mb-4">NEON ETHER</Text> */}

      {/* 🔹 Search */}
      <TextInput
        placeholder="Search arcade titles..."
        placeholderTextColor="#888"
        className="bg-[#141A3A] text-white p-4 rounded-xl mb-4"
      />

      {/* 🔹 Filters */}
      <View className="flex-row gap-2 mb-4">
        {["All", "Action", "RPG", "Puzzle"].map((filter) => (
          <TouchableOpacity
            key={filter}
            className="bg-[#1E293B] px-4 py-2 rounded-full"
          >
            <Text className="text-white text-sm">{filter}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🔹 Game List */}
      {games.map((game) => (
        <View key={game.id} className="bg-[#141A3A] p-4 rounded-xl mb-3">
          <Text className="text-white font-bold text-base">{game.title}</Text>

          <Text className="text-gray-400 text-sm">
            ⭐ {game.rating} • {game.players}
          </Text>

          <Text className="text-purple-400 text-xs mt-1">{game.tag}</Text>
        </View>
      ))}

      {/* 🔹 Featured Banner */}
      <View className="bg-[#1A1F4A] p-5 rounded-xl mt-6 mb-10">
        <Text className="text-purple-400 text-xs mb-1">EXCLUSIVE</Text>

        <Text className="text-white font-bold text-lg mb-2">
          VOID WALKER: ZERO
        </Text>

        <TouchableOpacity className="bg-cyan-400 px-4 py-2 rounded-full self-start">
          <Text className="text-black font-semibold">Join Waitlist</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
