// // import { Link } from "expo-router";
// import { Text, View } from "react-native";

// export default function Profile() {
//   return (
//     <View className="flex-1 justify-center items-center">
//       <Text className="text-center">Profile</Text>
//     </View>
//   );
// }

import {View, Text, ScrollView, Image} from "react-native";
import {FC} from "react";

interface StatCardProps {
    label: string;
    value: string;
    accent?: string;
}
interface ItemCardProps {
    title: string;
    rarity: string;
}

const StatCard: FC<StatCardProps> = ({label, value, accent}) => {
    return (
        <View className="bg-[#141A3A] p-5 rounded-2xl mb-4">
            <Text className="text-gray-400 text-sm mb-1">{label}</Text>
            <Text className="text-white text-2xl font-bold" style={accent ? { color:accent } : undefined}>{value}</Text>
        </View>
    );
};

const ItemCard: FC<ItemCardProps> = ({ title, rarity }) => {
    return (
      <View className="bg-[#141A3A] rounded-xl p-3 w-[48%] mb-4">
        <View className="h-24 bg-[#0B0F2A] rounded-lg mb-3" />
  
        <Text className="text-xs text-purple-400 mb-1">
          {rarity}
        </Text>
  
        <Text className="text-white text-sm font-semibold">
          {title}
        </Text>
      </View>
    );
  };

  const Profile: FC = () => {
    return (
      <ScrollView className="flex-1 bg-[#0B0F2A] px-4 pt-6">
        
        {/* 🔹 Header */}
        {/* <Text className="text-white text-lg font-bold mb-4">
          NEON ETHER
        </Text> */}
  
        {/* 🔹 Profile Card */}
        <View className="bg-[#141A3A] rounded-3xl p-5 items-center mb-6">
          
          {/* Avatar */}
          <Image
            source={{
              uri: "https://via.placeholder.com/100",
            }}
            className="w-24 h-24 rounded-2xl mb-3"
          />
  
          {/* Name */}
          <Text className="text-white text-lg font-bold">
            EtherealVoid_42
          </Text>
  
          <Text className="text-cyan-400 text-xs mb-4">
            GRANDMASTER RANK
          </Text>
  
          {/* Progress Bar */}
          <View className="w-full bg-gray-700 h-2 rounded-full mb-3">
            <View className="bg-purple-500 h-2 rounded-full w-[70%]" />
          </View>
  
          <View className="flex-row justify-between w-full">
            <Text className="text-gray-400 text-xs">
              970 XP
            </Text>
            <Text className="text-gray-400 text-xs">
              1200 XP
            </Text>
          </View>
        </View>
  
        {/* 🔹 Stats */}
        <StatCard label="Total Score" value="142" />
        <StatCard label="Win Rate" value="68.4%" accent="#22D3EE" />
  
        {/* 🔹 Recent Earnings */}
        <View className="bg-[#141A3A] p-5 rounded-2xl mb-6">
          <Text className="text-white font-semibold mb-3">
            Recent Earnings
          </Text>
  
          <View className="flex-row justify-between mb-2">
            <Text className="text-gray-400">
              Ether Strike Reward
            </Text>
            <Text className="text-green-400">
              +120 XP
            </Text>
          </View>
  
          <View className="flex-row justify-between">
            <Text className="text-gray-400">
              Tournament 1st Place
            </Text>
            <Text className="text-green-400">
              +350 XP
            </Text>
          </View>
        </View>
  
        {/* 🔹 Collected Items */}
        <View className="mb-10">
          <View className="flex-row justify-between mb-3">
            <Text className="text-white font-semibold">
              Collected Items
            </Text>
            <Text className="text-purple-400 text-sm">
              View All
            </Text>
          </View>
  
          <View className="flex-row flex-wrap justify-between">
            <ItemCard title="Void Crystal #04" rarity="Legendary" />
            <ItemCard title="Cyber Gauntlet X1" rarity="Rare" />
            <ItemCard title="Neon Master Key" rarity="Epic" />
            <ItemCard title="Nova Visor" rarity="Rare" />
          </View>
        </View>
      </ScrollView>
    );
  };
  
  export default Profile;


