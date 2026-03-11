import React, { FC } from "react";
import { View, Text, StyleSheet, Button } from "react-native";

import { useNavigateDetail } from "../../hooks";
import { PostImage as PostImageTypes } from "../../types";

const PostImage: FC<PostImageTypes> = ({ title, date, url, explanation }) => {
  const { onNavigateDetail: handleViewPress } = useNavigateDetail({
    title,
    date,
    url,
    explanation,
  });

  return (
    <View style={style.container}>
      <Text style={style.title}>{title}</Text>
      <Text style={style.date}>{date}</Text>
      <View style={style.button}>
        <Button title="View" onPress={handleViewPress} />
      </View>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    backgroundColor: "rgba(18,39,113,255)",
    borderRadius: 20,
    marginBottom: 12,
    padding: 12,
  },
  title: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 12,
  },
  date: {
    color: "white",
  },
  button: {
    alignItems: "flex-end",
  },
});

export default PostImage;
