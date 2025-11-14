import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Skeleton from "../../../utils/skeleton";

interface RecentlyAiredItem {
  id: string;
  image: { uri: string };
}

interface RecentlyAiredSectionProps {
  items: RecentlyAiredItem[];
  loading?: boolean;
}

const RecentlyAiredSection: React.FC<RecentlyAiredSectionProps> = ({ items, loading }) => {
  const renderItem = ({ item }: { item: RecentlyAiredItem }) => (
    <TouchableOpacity key={item.id} style={styles.item}>
      <Image source={item.image} style={styles.image} />
    </TouchableOpacity>
  );

  const renderSkeleton = () => (
      <View style={styles.container}>
        <View style={styles.header}>
          <Skeleton style={{ width: 150, height: 16 }} />
          <Skeleton style={{ width: 20, height: 20, borderRadius: 10 }} />
        </View>
        <FlatList
          data={Array.from({ length: 6 })}
          keyExtractor={(_, index) => `skeleton-${index}`}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={() => (
            <View style={styles.item}>
              <Skeleton style={{ width: 80, height: 80, borderRadius: 4 }} />
            </View>
          )}
        />
      </View>
  );

  if (loading) {
    return renderSkeleton();
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Items Recently Aired</Text>
        <Ionicons name="chevron-forward" size={20} />
      </View>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 10 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    alignItems: "center",
    marginBottom: 6,
  },
  title: { fontWeight: "bold", fontSize: 16 },
  item: { marginHorizontal: 5 },
  image: { width: 80, height: 80, borderRadius: 4 },
});

export default RecentlyAiredSection;
