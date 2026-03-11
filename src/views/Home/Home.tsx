import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Header from "../../components/Header";
import TodayImage from "../../components/TodayImage";
import LastFiveDaysImage from "../../components/LastFiveDaysImage";

import fetchApi from "../../utils/fetch";

import { PostImage } from "../../types";
import { format, set, sub } from "date-fns";

const Home = () => {
  const INSETS = useSafeAreaInsets();

  const [todayImage, setTodayImage] = useState<PostImage | null>(null);
  const [last5DaysImages, setLast5DaysImages] = useState<PostImage[]>([]);

  useEffect(() => {
    const loadTodayImage = async () => {
      try {
        const todayImageResponse = await fetchApi();
        setTodayImage(todayImageResponse);
      } catch (error) {
        setTodayImage(null);
      }
    };

    const loadLast5DaysImages = async () => {
      try {
        const today = new Date();

        const todayFormat = format(today, "yyyy-MM-dd");
        const fiveDaysAgoFormat = format(sub(today, { days: 5 }), "yyyy-MM-dd");

        const last5DaysImagesResponse = await fetchApi(
          "&start_date=" + fiveDaysAgoFormat + "&end_date=" + todayFormat,
        );

        setLast5DaysImages(last5DaysImagesResponse);
      } catch (error) {
        setLast5DaysImages([]);
      }
    };

    loadTodayImage().catch(console.error);
    loadLast5DaysImages().catch(console.error);
  }, []);

  return (
    <View
      style={{
        paddingHorizontal: 15,
        backgroundColor: "rgba(7,26,93,255)",
      }}
    >
      <Header />
      <TodayImage {...todayImage} />
      <LastFiveDaysImage images={last5DaysImages} />
    </View>
  );
};

export default Home;
