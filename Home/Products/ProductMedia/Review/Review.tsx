import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type ReviewItem = {
  name: string;
  value: string;
};

type Props = {
  data: ReviewItem[];
};

const { width } = Dimensions.get("window");

const ReviewsList: React.FC<Props> = ({ data }) => {
  
    const reviewData = data.filter((data)=>data.name==='review')

  const renderItem = ({ item }: { item: ReviewItem }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>

      <View style={styles.row}>
        {[...Array(5)].map((_, i) => (
          <Ionicons key={i} name="star" size={18} color="#F59E0B" />
        ))}
        <Text style={styles.verified}> Verified Purchase</Text>
      </View>

      <Text style={styles.review}>{item.value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={reviewData}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToAlignment="start"
        decelerationRate="fast"
        snapToInterval={width * 0.8 + 16}
        contentContainerStyle={{ paddingHorizontal: 8 }}
      />

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>See all reviews</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ReviewsList;

const styles = StyleSheet.create({
  container: {
    //paddingVertical: 60.5,
    backgroundColor: "#fff",
    height: 300,
   // backgroundColor: "red",
  },
  card: {
    width: width * 0.8,
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
    color: "#555",
    marginBottom: 6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  verified: {
    color: "#F59E0B",
    fontWeight: "500",
    marginLeft: 4,
  },
  review: {
    fontSize: 15,
    color: "#222",
    lineHeight: 22,
  },
  button: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 25,
    paddingVertical: 10,
    alignItems: "center",
    marginTop: 12,
    alignSelf: "center",
    width: width * 0.5,
  },
  buttonText: {
    color: "#555",
    fontSize: 15,
    fontWeight: "500",
  },
});
