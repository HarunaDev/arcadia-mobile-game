import { Tabs } from "expo-router";
// import { useAppSelector } from "../../redux/hooks";
// import { useEffect } from "react";
// import { useRouter } from "expo-router";
import { AuthGuard } from "../components/AuthGuard";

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
   <AuthGuard redirectTo="/(auth)/signin">
     <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="games" options={{ title: "Games" }} />
      <Tabs.Screen name="score" options={{ title: "Score" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
   </AuthGuard>
  );
}