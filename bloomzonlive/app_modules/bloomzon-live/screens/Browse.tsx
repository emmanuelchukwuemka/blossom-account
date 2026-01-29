import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import React from 'react';
import { useCategories } from '../../../hooks/useCategories';
import { avater } from '../../bloomzon-reels/screens/BloomzonReels';
import { height } from '../../../glob/style';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width / 2 - 24; // 2 items per row, with padding

const Browse: React.FC<{onPress:(item:any)=>void}> = ({onPress}) => {
  const { categories ,loading} = useCategories();
  return (
    <View style={styles.container}>
        <View style={{padding:10}}>
        <Text style={{fontWeight:"bold",fontSize:16}}>Browse Interests</Text>
</View>
{loading && <View style={{flex:1,height:height/2,display:"flex",alignItems:"center",justifyContent:"center"}}><ActivityIndicator size={30}/></View>}
      <FlatList
        data={categories}
        keyExtractor={(item, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={()=>onPress(item)} style={styles.card}>
            <Image source={{ uri:item.image }} style={styles.image} />
            <Text style={styles.text}>{item?.name || "Unnamed"}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
  },
  list: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: "space-between",
  },
  card: {
    width: ITEM_WIDTH,
    alignItems: "center",
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: "#f9f9f9",
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    padding:5
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});

export default Browse;
