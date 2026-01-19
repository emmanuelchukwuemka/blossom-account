import React from "react";
import { View, Text, Image, StyleSheet, Pressable } from "react-native";
import { inspirationStyles as styles } from "../components/Inspiration";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import Skeleton from "../../../utils/skeleton";
import { BR } from "../../../utils/height";
import { width } from "../../../glob/style";
import { TrueViewStream } from "../types/trueview.types";
import { formatNumberToReadable } from "../../../logics/lib";
import { router } from "expo-router";
/** Real card (unchanged) */
const HastoFollowCard:React.FC<{item:TrueViewStream}> = ({item}) => {
   const showVideo=async (item:TrueViewStream)=>{
  router.push({
    pathname:"/bloomzon-trueview/live-streaming",
    params:{item:JSON.stringify(item)}
  })
      }
  return (
    <Pressable onPress={()=>showVideo(item)} style={[{
      width:(width/2),
      marginLeft:-10
    }]}>
      <View>
        <Image source={{uri:item?.coverUrl}} style={[{
height:200,
borderRadius:10,
width:(width/2)-28,
          maxWidth:(width/2)-25,
          marginLeft:-1

        }]} />
        <View style={[styles.userTextCon,{
          width:"80%"
        }]}>
          <Text style={styles.userText}>
          {item?.title}
          </Text>
        </View>
        <View style={[styles.userRow2,{
          width:"80%"
        }]}>
          <Text style={styles.username}>{item?.profile?.fullName||"unknown"} </Text>
          <View style={styles.likes}>
            <FontAwesome name="thumbs-o-up" size={14} color="#555" />
            <Text style={styles.likeCount}>{formatNumberToReadable(item?.likesCount||0)}</Text>
          </View>
        </View>
      </View>
      <View style={{ maxWidth:"80%" }}>
        <Image source={{uri:item?.coverUrl||""}} style={styles.folloImage} />
        <View style={styles.userTextCon}>
          <Text style={styles.userText}>
          {item?.description||""}
          </Text>
        </View>
        <View style={styles.userRow2}>
          <Text style={styles.username}>{item?.profile?.fullName||"unknown"}</Text>
          <View style={styles.likes}>
            <FontAwesome
             name="thumbs-o-up"
             size={14} color="#555" />
            <Text style={styles.likeCount}>{formatNumberToReadable(item?.likesCount||0)}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default HastoFollowCard;

/** Skeleton that mirrors the real card exactly */
export const HastoFollowCardSkeleton = () => {
  return (
    <View style={styles.followCard}>
      {/* First user skeleton */}
      <View>
        {/* <Skeleton style={skeletonStyles.folloImage} /> */}
        <View style={styles.userTextCon}>
          <Skeleton style={skeletonStyles.userText} />
        </View>

        <View style={styles.userRow2}>
          <Skeleton style={skeletonStyles.username} />
          <View style={styles.likes}>
            <FontAwesome name="thumbs-o-up" size={14} color="#ccc" />
            <Skeleton style={skeletonStyles.likeCount} />
          </View>
        </View>
      </View>

      {/* Second user skeleton */}
      <View style={{ marginRight: 12 }}>
        {/* <Skeleton style={skeletonStyles.folloImage} /> */}
        <View style={styles.userTextCon}>
          <Skeleton style={skeletonStyles.userText} />
        </View>
        <View style={styles.userRow2}>
          <Skeleton style={skeletonStyles.username} />
          <View style={styles.likes}>
            <FontAwesome name="thumbs-o-up" size={14} color="#ccc" />
            <Skeleton style={skeletonStyles.likeCount} />
          </View>
        </View>
      </View>
    </View>
  );
};

const skeletonStyles = StyleSheet.create({
  // mirror the real card sizes/layout so skeleton looks identical
  folloImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  userText: {
    // approximate multi-line description area
    width: (width/2)-30,
    height: 200,
    borderRadius: 6,
  },
  username: {
    width: 70,
    height: 16,
    borderRadius: 6,
  },
  likeCount: {
    width: 40,
    height: 14,
    borderRadius: 6,
    marginLeft: 8,
  },
});
