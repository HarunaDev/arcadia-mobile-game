import { Stack, Redirect } from "expo-router";
import { useAppSelector } from "../../redux/hooks";

export default function AuthLayout() {
  const user = useAppSelector((state) => state.app.user);

  // ✅ Already logged in → go to app
  if (user) {
    return <Redirect href="/(tabs)" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}