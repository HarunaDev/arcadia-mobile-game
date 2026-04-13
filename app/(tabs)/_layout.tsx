import { AuthGuard } from "../components/AuthGuard";
import { Tabs, Redirect } from "expo-router";
import { useAppSelector } from "../../redux/hooks";
import { HeaderProvider } from "../contexts/HeaderContext";
import { View } from "react-native";
import DynamicHeader from "../components/DynamicHeader";

export default function TabsLayout() {
  //   const user = useAppSelector((state) => state.app.user);

  //   const router = useRouter();

  //   useEffect(() => {
  //     if (user) {
  //       router.replace("/(auth)/signin");
  //     }
  //   }, [user, router])

  //   🚫 Not logged in → block access
  //   if (!user) {
  //     return <Redirect href="/(auth)/signin" />;
  //   }

  return (
    <AuthGuard redirectTo="/(tabs)">
      <HeaderProvider>
        <View className="flex-1 bg-[#0B0F2A]">
          <DynamicHeader />

          <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="index" options={{ title: "Home" }} />
            <Tabs.Screen name="games" options={{ title: "Games" }} />
            <Tabs.Screen name="score" options={{ title: "Score" }} />
            <Tabs.Screen name="profile" options={{ title: "Profile" }} />
          </Tabs>
        </View>
      </HeaderProvider>
    </AuthGuard>
  );
}
