import {
    View,
    Text,
    ScrollView,
  } from "react-native";
  import { FC } from "react";
  
  interface LeaderboardEntry {
    id: string;
    name: string;
    score: number;
  }
  
  const leaderboard: LeaderboardEntry[] = [
    { id: "1", name: "VoidMaster", score: 980 },
    { id: "2", name: "NeonRider", score: 870 },
    { id: "3", name: "CyberFlux", score: 820 },
    { id: "4", name: "You", score: 780 },
  ];
  
  const Score: FC = () => {
    return (
      <ScrollView className="flex-1 bg-[#0B0F2A] px-4 pt-6">
        
        {/* 🔹 Header */}
        <Text className="text-white text-lg font-bold mb-4">
          Score & Rankings
        </Text>
  
        {/* 🔹 Your Rank */}
        <View className="bg-[#141A3A] p-5 rounded-2xl mb-6">
          <Text className="text-gray-400 mb-1">
            Your Rank
          </Text>
          <Text className="text-white text-3xl font-bold">
            #4
          </Text>
        </View>
  
        {/* 🔹 Score Summary */}
        <View className="bg-[#141A3A] p-5 rounded-2xl mb-6">
          <Text className="text-gray-400 mb-2">
            Total Score
          </Text>
          <Text className="text-cyan-400 text-3xl font-bold">
            780 XP
          </Text>
        </View>
  
        {/* 🔹 Leaderboard */}
        <View className="mb-10">
          <Text className="text-white font-semibold mb-3">
            Leaderboard
          </Text>
  
          {leaderboard.map((player, index) => (
            <View
              key={player.id}
              className="bg-[#141A3A] p-4 rounded-xl mb-3 flex-row justify-between"
            >
              <Text className="text-gray-300">
                #{index + 1} {player.name}
              </Text>
  
              <Text className="text-white font-semibold">
                {player.score}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    );
  };
  
  export default Score;