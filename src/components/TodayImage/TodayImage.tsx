import React, { FC } from "react";
import { View, Text, StyleSheet, Button, Image } from "react-native";

import { useNavigateDetail } from "../../hooks";
import { PostImage } from "../../types";

const TodayImage: FC<PostImage> = ({ title, url, date, explanation }) => {
  const { onNavigateDetail: handleViewPress } = useNavigateDetail({
    title,
    url,
    date,
    explanation,
  });

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: url }} style={styles.image} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.date}>{date}</Text>
      <Button title="View Image" onPress={handleViewPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#2c449d",
    marginVertical: 15,
    borderRadius: 32,
    padding: 15,
  },
  imageContainer: {},
  image: {
    width: "100%",
    height: 200,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#fff",
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },
  date: {
    color: "#fff",
    fontSize: 14,
    marginVertical: 5,
  },
});

export default TodayImage;
