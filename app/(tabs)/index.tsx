// import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import type { JSX } from "react";
import { useRef } from "react";
import {
    ImageBackground,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useScrollToTopOnFocus } from "../../hooks/useScrollToTopOnFocus";

interface Mission {
  id: string;
  title: string;
  progress: number;
  reward: string;
}

const missions: Mission[] = [
  {
    id: "1",
    title: "Star Voyager",
    progress: 75,
    reward: "+500 XP",
  },
  {
    id: "2",
    title: "Top Scorer",
    progress: 40,
    reward: "+150 XP",
  },
  {
    id: "3",
    title: "Word Runner",
    progress: 40,
    reward: "+150 XP",
  },
  {
    id: "4",
    title: "Top Scorer",
    progress: 40,
    reward: "+150 XP",
  },
];

export default function Index(): JSX.Element {
  const scrollRef = useRef<ScrollView>(null);

  // ✅ Just call the hook
  useScrollToTopOnFocus(scrollRef);
  return (
    <ScrollView className="flex-1 bg-[#0B0F2A] px-4 pt-8" ref={scrollRef}>
      {/* header */}
      {/* <View className="flex-row justify-between items-center mb-6">
        <Text className="text-white text-lg font-bold">NEON ETHER</Text>

        <TouchableOpacity className="bg-purple-600 px-4 py-2 rounded-full">
          <Text className="text-white text-sm font-semibold">Play</Text>
        </TouchableOpacity>
      </View> */}

      {/* Hero Banner */}
      <ImageBackground
        source={{ uri: "https://via.placeholder.com/400x200" }}
        className="rounded-2xl overflow-hidden mb-6"
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.7)", "transparent"]}
          className="p-5"
        >
          <Text className="text-white text-2xl font-bold mb-2">
            ETHER DRIFTERS
          </Text>

          <Text className="text-gray-300 text-sm mb-4">
            The ultimate high-stakes neon racing experience.
          </Text>

          <View className="flex-row gap-3">
            <TouchableOpacity className="bg-cyan-400 px-4 py-2 rounded-full">
              <Text className="text-black font-semibold">Play Now</Text>
            </TouchableOpacity>

            <TouchableOpacity className="bg-white/10 px-4 py-2 rounded-full">
              <Text className="text-white">Leaderboard</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </ImageBackground>

      {/* Daily missions */}
      <View className="mb-6">
        <View className="flex-row justify-between mb-3">
          <Text className="text-white font-semibold text-lg">
            Daily Missions
          </Text>

          <Text className="text-purple-400 text-sm">View All</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {missions.map((mission) => (
            <View
              key={mission.id}
              className="bg-[#141A3A] p-4 rounded-xl mr-3 w-40"
            >
              <Text className="text-white font-semibold mb-2">
                {mission.title}
              </Text>

              <View className="bg-gray-700 h-2 rounded-full mb-2">
                <View
                  style={{ width: `${mission.progress}%` }}
                  className="bg-purple-500 h-2 rounded-full"
                />
              </View>

              <Text className="text-gray-400 text-xs">{mission.reward}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* New Arrivals */}
      <View>
        <View className="flex-row justify-between mb-3">
          <Text className="text-white font-semibold text-lg">New Arrivals</Text>
        </View>

        {/* Game Card */}
        <View className="bg-[#141A3A] p-4 rounded-xl mb-4">
          <Text className="text-cyan-400 text-xs mb-1">RPG * ACTION</Text>

          <Text className="text-white font-bold text-lg mb-1">
            VOID HUNTERS
          </Text>

          <Text className="text-gray-400 text-sm mb-3">
            Explore the depths of fractured galaxies
          </Text>

          <Text className="text-purple-400 text-xs">2.4k playing</Text>
        </View>

        <View className="bg-[#141A3A] p-4 rounded-xl mb-4">
          <Text className="text-red-400 text-xs mb-1">CARD GAME</Text>

          <Text className="text-white font-bold text-lg">GLITCH DECK</Text>
        </View>

        <View className="bg-[#141A3A] p-4 rounded-xl mb-4">
          <Text className="text-yellow-400 text-xs mb-1">PUZZLE</Text>
          <Text className="text-white font-bold text-lg">LOGIC CORE</Text>
        </View>

        <View className="bg-[#1A1F4A] p-5 rounded-xl mb-10">
          <Text className="text-purple-400 text-xs mb-1">COMPETITIVE</Text>

          <Text className="text-white font-bold text-lg mb-2">
            PVP ARENA: SEASON 1
          </Text>

          <Text className="text-gray-400 text-sm">
            Stake your claim in the world’s first decentralized battleground.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
