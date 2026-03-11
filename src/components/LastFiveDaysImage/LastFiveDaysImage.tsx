import React, { FC } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

import PostImage from "../PostImage";

import { PostImage as PostImageTypes } from "../../types";

const LastFiveDaysImage: FC<{ images: PostImageTypes[] }> = ({ images }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Last 5 days images</Text>
      <ScrollView style={styles.content}>
        {images?.map((image, index) => (
          <PostImage key={index} {...image} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  content: {
    marginTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
});
export default LastFiveDaysImage;
