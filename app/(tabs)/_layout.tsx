import { AuthGuard } from "../components/AuthGuard";
import { Tabs, Redirect } from "expo-router";
import { useAppSelector } from "../../redux/hooks";
import { HeaderProvider } from "../contexts/HeaderContext";
import { View } from "react-native";
import DynamicHeader from "../components/DynamicHeader";
import { icons } from "@/constants/icons";
import TabIcon from "../components/TabIcon";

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

          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: "#d3d3d390",
              tabBarStyle: {
                // position: "absolute",
                // bottom: 35,
                // marginHorizontal: 20,
                // height: 50,
                borderRadius: 30,
                backgroundColor: "#0F0D23",
                borderWidth: 1,
                borderColor: "#1E293B",
                overflow: "hidden",
              },
              tabBarItemStyle: {
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              },
            }}
          >
            <Tabs.Screen
              name="index"
              options={{
                title: "Home",
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon
                      focused={focused}
                      icon={icons.home}
                      title="Home"
                    />
                  ),
              }}
            />
            <Tabs.Screen name="games" options={{
                title: "Games",
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon
                      focused={focused}
                      icon={icons.play}
                      title="Games"
                    />
                  ),
              }} />
            <Tabs.Screen name="score" options={{
                title: "Score",
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon
                      focused={focused}
                      icon={icons.save}
                      title="Score"
                    />
                  ),
              }} />
            <Tabs.Screen name="profile" options={{
                title: "Profile",
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    <TabIcon
                      focused={focused}
                      icon={icons.person}
                      title="Profile"
                    />
                  ),
              }} />
          </Tabs>
        </View>
      </HeaderProvider>
    </AuthGuard>
  );
}
