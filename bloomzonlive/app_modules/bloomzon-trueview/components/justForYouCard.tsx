import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React from 'react'
import { FontAwesome, Ionicons } from '@expo/vector-icons'
import { TrueViewStream } from '../types/trueview.types';
import { truncateString } from '../../../logics/date';
import { formatNumberToReadable } from '../../../logics/lib';
import { router } from 'expo-router';
const Skeleton=({style}:{style:any})=>{
  return <View style={[{backgroundColor:"#f0f3f7ff"},style]}/>
}
const JustForYouCard:React.FC<{item:TrueViewStream}> = ({item}:{item:TrueViewStream}) => {
  // const navigation = useNavigation();
     const showVideo=async (item:TrueViewStream)=>{
    // (navigation.navigate as any)("ReplayScreen" as never,{item});
    router.push({
      pathname:"/bloomzon-trueview/live-streaming",
      params:{item:JSON.stringify(item)}
    })
        }
  return (
     <View
              
                  style={{ marginRight: 12, flexDirection: "row" }}
                >
                  {/* Image 1 */}
                  <View style={styles.justForYouCard}>
                    <TouchableOpacity
                      onPress={() =>{showVideo(item)}}
                    >
                      <Image
                        source={{uri:item?.coverUrl}}
                        style={styles.justImage}
                      />
                    </TouchableOpacity>
                    <View style={styles.videoTag}>
                      <Ionicons name="play" size={12} color="#fff" />
                      <Text style={styles.videoTagText}>{item.duration||"00:00"}</Text>
                    </View>
                    <View style={styles.userTextCon}>
                      <Text style={styles.userText}>
                        {truncateString(item?.description,30)}
                      </Text>
                    </View>
                    <View style={styles.userRow}>
                      <View style={styles.userRow1}>
                        <Image
                          source={{uri:item?.profile?.profilePicture}}
                          style={styles.avatar}
                        />
                        <Text style={styles.userText}>{item?.profile?.pageName||item?.profile?.fullName }</Text>
                      </View>
                      <View style={styles.likes}>
                        <FontAwesome name="thumbs-o-up" size={14} color="#555" />
                        <Text style={styles.likeCount}>{formatNumberToReadable(item?.likesCount)}</Text>
                      </View>
                    </View>
                  </View>

                </View>
  )
}




export const JustForYouCardSkeleton:React.FC = ({}) => {
  return (
     <View
                  style={{ marginRight: 12, flexDirection: "row" }}
                >
                
                  <View style={styles.justForYouCard}>
                    <TouchableOpacity
                    >
                      <Skeleton
                        style={styles.justImage}
                      />
                    </TouchableOpacity>
                    <View style={styles.userRow}>
                      <View style={styles.userRow1}>
                        <Skeleton
                          style={styles.avatar}
                        />
                      </View>
                      <View style={styles.likes}>
                        <Skeleton  style={[{width:100,borderRadius:30}]}/>
                      </View>
                    </View>
                  </View>
                </View>
  )
}

export default JustForYouCard;

const styles=StyleSheet.create({

 videoTag: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  videoTagText: {
    color: "#fff",
    fontSize: 10,
    marginLeft: 4,
  },
  justForYouCard: {
    marginBottom: 12,
    // width: 200,
    // position: "relative",
    marginRight: 10,
  },
  justImage: {
    width: 170,
    height: 250,
    borderRadius: 10,
  },
    avatar: {
    width: 20,
    backgroundColor:"#ccc",
    height: 20,
    borderRadius: 30,
    marginRight: 10,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 7,
    justifyContent: "space-between",
  },
  userRow1: {
    flexDirection: "row",
  },
  userRow2: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  userTextCon: {
    width: 170,
    fontSize: 10,
    marginTop: 5,
  },
  userText: {
    fontSize: 12,
  },
  likes: {
    flexDirection: "row",
    alignItems: "center",
  },
  likeCount: {
    marginLeft: 4,
    fontSize: 12,
    color: "#555",
  },

})