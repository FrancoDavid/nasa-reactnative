import { SafeAreaProvider } from "react-native-safe-area-context";
import { View } from "react-native";

import Home from "./src/views/Home";

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: "rgba(7,26,93,255)" }}>
        <Home />
      </View>
    </SafeAreaProvider>
  );
}
