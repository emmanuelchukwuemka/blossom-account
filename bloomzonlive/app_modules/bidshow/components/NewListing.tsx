import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { BidShow } from "../types/types";
import { parse } from "../../../logics/date";
import { Colors } from "../../../constants/Colors";
import { router } from "expo-router";


interface Props {
  data: BidShow[];
  onSeeAll?: () => void;
  error:string,
  onRefresh:()=>void
}

const NewListings: React.FC<Props> = ({ data, onSeeAll,error ,onRefresh}) => {
    data=data.sort((a:BidShow,b:BidShow)=>{
  return  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
})
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>New Listings</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>
{data.length==0 && <View style={{display:"flex",alignItems:"center",justifyContent:"center",height:100}}><Text
style={{fontSize:12,
  fontStyle:"italic"
}}
>{error || "No new listing"}</Text>
<View style={{marginVertical:5}}></View>
<TouchableOpacity style={{
  backgroundColor:Colors.primary,
  borderRadius:20,
  paddingVertical:5,
  paddingHorizontal:20
}} onPress={onRefresh}><Text style={{color:"white"}}>Refresh</Text></TouchableOpacity>
</View>}
      <FlatList
        horizontal
        data={data}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() =>{
              router.push({
         pathname:"/(tabs)/bloomzon-bidshow-stream",
                params: item as unknown as any
              })
            }}>
              <Image source={{ uri: parse(item.media)?.[0]?.url }} style={styles.image} resizeMode="cover" />
            </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default NewListings;

const styles = StyleSheet.create({
  container: { marginTop: 10,
    paddingHorizontal: 10,

  },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10},
  title: { fontSize: 18, fontWeight: "600" },
  seeAll: { color: "#FF7A00", fontWeight: "500" },
  card: {
    marginRight: 10,
    borderRadius: 10,
    overflow: "hidden",
    width: 120,
    height: 140,
    backgroundColor: "#f2f2f2",
  },
  image: { width: "100%", height: "100%" },
});
