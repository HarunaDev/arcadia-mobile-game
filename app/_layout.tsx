import { Slot } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../redux/store";
// import { SafeAreaView } from "react-native-safe-area-context";
import "./globals.css";

export default function RootLayout() {
  return (
    <Provider store={store}>
      {/* <SafeAreaView > */}
      <Slot /> {/* ✅ REQUIRED */}
      {/* </SafeAreaView> */}
    </Provider>
  );
}