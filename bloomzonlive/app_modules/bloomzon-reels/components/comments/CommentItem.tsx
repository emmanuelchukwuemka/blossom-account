import React, { memo, useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { AntDesign, FontAwesome } from "@expo/vector-icons";
import { ReelsComments } from "./comments.types";
import Skeleton from "../../../../utils/skeleton";
import { bloomzonSellerAppApi } from "../../../../configs/sellerAppApi";
import useUser from "../../../../hooks/useUser";
import { height, width } from "../../../../glob/style";
import { parse } from "../../../../logics/date";

interface Props {
  item: ReelsComments;
  onReply: (item: ReelsComments) => void;
  noLikes?: boolean
}

const CommentItem: React.FC<Props> = ({ item, onReply ,noLikes}) => {
  const { user, token } = useUser();
  const [likes, setLikes] = useState<string[]>(parse(item.likes) || [])
  const [liking, setLiking] = useState<boolean>(false);
  const [liked, setLiked] = useState<boolean>(false);
  const [likedIncluded, setLikedIncluded] = useState<boolean>(false);

  const checkIfLiked = useCallback(async () => {
    try {

      //get likes
      bloomzonSellerAppApi.get("/api/v1/reels/likes/" + item.id).then((res: any) => {
        console.log(res.data);
      }).catch((err) => {
        console.error("failed to get likes", err);
      });




      const res = await bloomzonSellerAppApi.post("/api/v1/reels/check-like/" + item.id, {
        reelId: item.id,
        userId: user?.id.toString()
      }, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      })
      console.log(res.data.isLiked);
      setLiked(res?.data?.isLiked ? true : false);
      setLikedIncluded(true);
    }
    catch (err: any) {
      // console.log(err)
    }
  }, [user])

  const handleLike = async () => {
    try {
      setLiking(true)
      console.log("liking reel.")
      const res = await bloomzonSellerAppApi.put("/api/v1/reels/toggle-comment-likes/" + item.id, { userId: user?.id?.toString() }, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      })
      console.log("handle likes...")
      setLikes(res.data)
    }
    catch (err: any) {
      console.log("Error", err);
    }
    finally {
      setLiking(false);
    }
  }


  useEffect(() => {
    checkIfLiked();
  }, []);
  
  return (

    <View style={styles.row}>
      <Image source={{ uri: item.profilePicture }} style={styles.avatar} />
      <View style={{ flex: 1 }}>
        <View style={styles.headerLine}>
          <Text style={styles.username}>{item.username}</Text>
          {item.isStreamer && <Text style={styles.creator}> · Creator</Text>}
        </View>

        {!item?.loading ? <Text style={styles.text}>{item.content}</Text> : <Skeleton width={width * 0.4} height={40} style={{
          borderRadius: 10
        }} />}
        {!item?.loading ? <View style={styles.actionRow}>
          <Text style={styles.timeText}>{item.createdAt}</Text>
          <TouchableOpacity onPress={() => onReply(item)}>
            <Text style={styles.replyText}> Reply</Text>
          </TouchableOpacity>
        </View> : <View style={[styles.actionRow, { marginTop: 5 }]}>
          <Skeleton width={width * 0.1} height={20} />
          <TouchableOpacity onPress={() => onReply(item)}>
            <Skeleton width={width * 0.2} height={20} />
          </TouchableOpacity>
        </View>}
      </View>
      {!noLikes && <>{!item?.loading ? <TouchableOpacity disabled={liking} onPress={() => {
        handleLike();
      }} style={{ display: 'flex', justifyContent: "center", alignItems: 'center', padding: 10, width: 50, height: 50, borderRadius: 25, backgroundColor: '#edebf4ff' }}>
        {liking ? <ActivityIndicator /> : <FontAwesome name={likes.includes(user?.id?.toString() || "") ? "heart" : "heart-o"} size={20} />}
        {likes.length && <Text>{likes.length}</Text>}
      </TouchableOpacity> : <Skeleton width={width * 0.1} height={20} />}</>}
    </View>
  );
}
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 17,
    marginRight: 8,
  },
  headerLine: {
    flexDirection: "row",
    alignItems: "center",
  },
  username: { fontWeight: "600", fontSize: 14 },
  creator: { color: "#F67F00", marginLeft: 4, fontSize: 12 },
  text: { fontSize: 13, marginVertical: 3 },
  actionRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  timeText: { color: "#888", fontSize: 12 },
  replyText: { color: "#555", fontSize: 12 },
});

export default memo(CommentItem);
