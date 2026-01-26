import React from "react";
import {
  View,
  Text,
  FlatList,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { BidShow } from "../types/types";
import { parse } from "../../../logics/date";
import { router } from "expo-router";

// Define navigation type
type RootStackParamList = {
  BidShowLive: { item: BidShow };
};

interface Props {
  data: BidShow[];
}

const JustPickedForYou: React.FC<Props> = ({ data }) => {
   data=data.sort((a:BidShow,b:BidShow)=>{
    return  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Just Picked For You</Text>



{data.length==0 && <View style={{display:"flex",justifyContent:"center",height:100}}><Text
style={{fontSize:12,
  fontStyle:"italic"
}}
>No data found</Text></View>}


      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({
              pathname:"/(tabs)/bloomzon-bidshow-stream",
              params: item as any})}
          >
            {/* User Row */}
            <View style={styles.userRow}>
              <ImageBackground
                source={{ uri: parse(item.media)?.[0]?.url }}
                style={styles.avatar}
                imageStyle={{ borderRadius: 50 }}
              />
              <Text style={styles.username}>{item.brand}</Text>
            </View>

            {/* Sale Card */}
            <ImageBackground
              source={{ uri:   parse(item.media)?.[0]?.url }}
              style={styles.saleCard}
              imageStyle={{ borderRadius: 10 }}
            >
              {!parse(item?.moreOptions).videoUrl && <View style={styles.liveTag}>
                <Text style={styles.liveText}>LIVE</Text>
              </View>}
              {/* <Text style={styles.saleText}>SALE</Text> */}
              <Text style={styles.description}>{item.title}</Text>
            </ImageBackground>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default JustPickedForYou;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,

    paddingHorizontal: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  card: {
    marginRight: 15,
    width: 160,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius:15,
    marginRight: 8,
    backgroundColor: "#ddd",
  },
  username: {
    fontWeight: "500",
  },
  saleCard: {
    width: "100%",
    height: 180,
    justifyContent: "flex-end",
    padding: 10,
    backgroundColor: "#616161ff",
  },
  liveTag: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "red",
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  liveText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  saleText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  description: {
    color: "#fff",
    fontSize: 12,
    marginTop: 4,
  },
});
