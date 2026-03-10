import React from "react";
import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Header from "../../components/Header";

const Home = () => {
  const INSETS = useSafeAreaInsets();

  return (
    <View
      style={{
        paddingTop: INSETS.top,
        paddingBottom: INSETS.bottom,
        paddingHorizontal: 15,
      }}
    >
      <Header />
    </View>
  );
};

export default Home;
