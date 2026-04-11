import { useRouter } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/appSlice";
import { useLoginMutation } from "../../redux/slices/authApiSlice";
  
  export default function SignInScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  
    const [login, { isLoading }] = useLoginMutation();
    const dispatch = useDispatch();
    const router = useRouter();
  
    const handleLogin = async () => {
      try {
        const res = await login({ email, password }).unwrap();
  
        dispatch(setUser(res));
  
        router.replace("/(auth)/create-profile");
      } catch (err) {
        console.log(err);
      }
    };
  
    return (
      <View className="flex-1 bg-[#0F172A] justify-center px-6">
        {/* Logo */}
        <Text className="text-3xl font-bold text-center text-white mb-2">
          NEON ETHER
        </Text>
        <Text className="text-center text-gray-400 mb-8">
          Enter the digital arcade
        </Text>
  
        {/* Email */}
        <TextInput
          placeholder="Email address"
          placeholderTextColor="#888"
          value={email}
          onChangeText={setEmail}
          className="bg-[#1E293B] text-white p-4 rounded-xl mb-4"
        />
  
        {/* Password */}
        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          className="bg-[#1E293B] text-white p-4 rounded-xl mb-6"
        />
  
        {/* Button */}
        <TouchableOpacity
          onPress={handleLogin}
          className="bg-purple-600 p-4 rounded-xl items-center"
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold">Enter Interface</Text>
          )}
        </TouchableOpacity>
  
        {/* Link */}
        <TouchableOpacity
          onPress={() => router.push("/(auth)/create-profile")}
          className="mt-6"
        >
          <View className="flex justify-center items-center">
          <Text className="text-center text-gray-400">
            New player?{" "}</Text>
            <Text className="text-purple-400">Initialize Account</Text>
          </View>
          
        </TouchableOpacity>
      </View>
    );
  }