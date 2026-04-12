import { Tabs, Redirect } from "expo-router";
import { useAppSelector } from "../../redux/hooks";

export default function TabsLayout() {
  const user = useAppSelector((state) => state.app.user);

//   🚫 Not logged in → block access
//   if (!user) {
//     return <Redirect href="/(auth)/signin" />;
//   }

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="games" options={{ title: "Games" }} />
      <Tabs.Screen name="score" options={{ title: "Score" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}