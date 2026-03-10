import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Header from "../../components/Header";
import fetchApi from "../../utils/fetch";
import TodayImage from "../../components/TodayImage";
import { PostImage } from "../../types";

const Home = () => {
  const INSETS = useSafeAreaInsets();
  const [todayImage, setTodayImage] = useState<PostImage | null>(null);

  useEffect(() => {
    const loadTodayImage = async () => {
      try {
        const todayImageResponse = await fetchApi();
        setTodayImage(todayImageResponse);
      } catch (error) {
        setTodayImage(null);
      }
    };

    loadTodayImage().catch(console.error);
  }, []);

  return (
    <View
      style={{
        paddingTop: INSETS.top,
        paddingBottom: INSETS.bottom,
        paddingHorizontal: 15,
      }}
    >
      <Header />
      <TodayImage {...todayImage} />
    </View>
  );
};

export default Home;
