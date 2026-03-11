import { SafeAreaProvider } from "react-native-safe-area-context";
import { View } from "react-native";

import Routes from "./src/routes";

export default function App() {
  return (
    <SafeAreaProvider>
      <Routes />
    </SafeAreaProvider>
  );
}
