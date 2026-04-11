import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function CreateProfileScreen() {
  const [handle, setHandle] = useState("");
  const [recoveryEmail, setRecoveryEmail] = useState("");

  const router = useRouter();

  const handleSubmit = () => {
    // Save profile info to redux later if needed
    router.replace("/(tabs)");
  };

  return (
    <View className="flex-1 bg-[#0F172A] px-6 justify-center">
      {/* Steps */}
      {/* <View className="flex-row justify-center mb-6 space-x-2">
          <View className="w-8 h-8 rounded-full bg-purple-600 items-center justify-center">
            <Text className="text-white">1</Text>
          </View>
          <View className="w-8 h-8 rounded-full bg-gray-700 items-center justify-center">
            <Text className="text-gray-300">2</Text>
          </View>
          <View className="w-8 h-8 rounded-full bg-gray-700 items-center justify-center">
            <Text className="text-gray-300">3</Text>
          </View>
        </View> */}

      {/* Title */}
      <Text className="text-white text-2xl font-bold mb-2">Forge Your Profile</Text>
      <Text className="text-gray-400 mb-6">Choose your unique identity</Text>

      {/* Handle */}
      <TextInput
        placeholder="e.g EtherUser_99"
        placeholderTextColor="#888"
        value={handle}
        onChangeText={setHandle}
        className="bg-[#1E293B] text-white p-4 rounded-xl mb-4"
      />

      {/* Recovery */}
      <TextInput
        placeholder="Recovery email (optional)"
        placeholderTextColor="#888"
        value={recoveryEmail}
        onChangeText={setRecoveryEmail}
        className="bg-[#1E293B] text-white p-4 rounded-xl mb-6"
      />

      {/* Button */}
      <TouchableOpacity
        onPress={handleSubmit}
        className="bg-purple-600 p-4 rounded-xl items-center"
      >
        <Text className="text-white font-semibold">Initialize Profile</Text>
      </TouchableOpacity>

      {/* Features */}
      <View className="mt-10 space-y-4">
        <Text className="text-gray-400">🔒 Secure account system</Text>
        {/* <Text className="text-gray-400">🎨 Custom avatar support</Text> */}
      </View>
    </View>
  );
}
