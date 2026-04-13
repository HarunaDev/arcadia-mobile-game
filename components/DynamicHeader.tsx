import { Text, TouchableOpacity, View } from "react-native";
import { useHeader } from "../contexts/HeaderContext";

export default function DynamicHeader() {
  const { showPlayButton, onPlayPress } = useHeader();

  return (
    <View className="flex-row justify-between items-center px-4 pt-8 pb-4">
      <Text className="text-white text-lg font-bold">NEON ETHER</Text>
      
      {showPlayButton && (
        <TouchableOpacity 
          onPress={onPlayPress}
          className="bg-purple-600 px-4 py-2 rounded-full"
        >
          <Text className="text-white text-sm font-semibold">Play</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}