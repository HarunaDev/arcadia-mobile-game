import { FC } from "react";
import {
  Image,
  ImageBackground,
  Text,
  View,
  ImageSourcePropType,
} from "react-native";
import { icons } from "@/constants/icons";

interface TabIconProps {
  focused: boolean;
  icon: ImageSourcePropType;
  title: string;
}

const TabIcon: FC<TabIconProps> = ({ focused, icon, title }) => {
    if (focused) {
      return (
        <View className="justify-center items-center bg-[#9333ea] w-8 h-8 rounded-xl">
        <Image
          source={icon}
          className="w-5 h-5 rounded-xl"
          style={{ tintColor: "#ffffff" }}
        />
      </View>
      );
    }
  
    return (
      <View className="justify-center items-center">
        <Image
          source={icon}
          className="w-5 h-5"
          style={{ tintColor: "#A8B5DB" }}
        />
      </View>
    );
  };
  
  export default TabIcon;