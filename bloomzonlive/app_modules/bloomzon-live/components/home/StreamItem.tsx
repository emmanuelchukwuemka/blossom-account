import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { bloomzon_live_stream } from "../../types/bloomzonlive.types";
import { height, width } from "../../../../glob/style";
import { router } from "expo-router";
import { AntDesign, Ionicons } from "@expo/vector-icons";

interface Props {
  item: bloomzon_live_stream;
}

const StreamItem: React.FC<Props> = ({ item }) => {
  const formattedDate = new Date(item.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={()=>{
router.push({
  pathname:"/(tabs)/bloomzon-live-stream",
  params:{item:JSON.stringify(item)} as any
})
    }}>
      {/* Cover Image */}
      <Image source={{ uri: item.coverUrl }} style={styles.coverImage}  />

      {/* Date Tag */}
      <View style={styles.dateTag}>
        <Text style={styles.dateText}>{formattedDate}</Text>
      </View>

      {/* Bottom Overlay */}
      <View style={styles.overlay}>
        <View style={{
          display:"flex",
          alignItems:"center",
        justifyContent:"space-between",
        flexDirection:"row"
        }}>        <View style={styles.userRow}>
          <Image
            source={{
              uri:
                item.moreOptions?.videoCoverImageUrl || item?.coverUrl ||
                "https://via.placeholder.com/40",
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.title} numberOfLines={1}>
              #{item.title}
            </Text>
            <Text style={styles.subtitle} numberOfLines={1}>
              {item.moreOptions?.channelName || "Unknown Channel"}
            </Text>
          </View>
        </View>


        <View style={styles.playButton}>
         <Ionicons name="play" size={25} color="white" />
        </View>

        </View>


      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width:"100%",
    minHeight:width - (width/3),
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#f2f2f2",
    marginRight: 14,
    marginTop:20
  },
  coverImage: {
    width: "100%",
    position: "absolute",
    height:"100%",
    objectFit:"cover",
    borderRadius: 12,
  },
  dateTag: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  dateText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.55)",
    padding: 10,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#fff",
  },
  subtitle: {
    fontSize: 12,
    color: "#ccc",
  },
  playButton:{
    width:50,
    height:50,
    borderRadius:25,
    backgroundColor:'#000000a9',
    display:'flex',
    alignItems:'center',
    justifyContent:"center"
  },
});

export default StreamItem;
