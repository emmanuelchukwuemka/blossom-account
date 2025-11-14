import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, ActivityIndicator, Pressable, ImageBackground, FlatList } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import { Icon } from 'native-base'
import { GENERAL, PRIMARY_COLOR } from '../constant/colors'
import { Ionicons } from '@expo/vector-icons';
import { TrueViewStream } from '../types/trueview.types'
import Skeleton from '../../../utils/skeleton'
import JustForYouCard, { JustForYouCardSkeleton } from '../components/justForYouCard'
import HastoFollowCard, { HastoFollowCardSkeleton } from '../components/hastoFollowCard'
import { bloomzonlive_api } from '../../../configs/api'
import { sortObjectsByDate2 } from '../../../logics/lib'
import { getErrorMessage, truncateString } from '../../../logics/date'
import { Colors } from '../../../constants/Colors'
import { router } from 'expo-router';
import { width } from 'bloomzonlive/glob/style';

interface HotTopicsProps{

}
const Inspiration = () => {
    const [loading,setLoading]=useState<boolean>(false);
    const [refreshing,setRefreshing]=useState<boolean>(false);
    const loadingTopics=useMemo(()=>loading,[loading]);
    const loadingJustForYou=useMemo(()=>loading,[loading]);
    const loadingToFollow=useMemo(()=>loading,[loading]);

const [data, setData]=useState<TrueViewStream[]>([]);
const [error,setError]=useState<string>("");
    useEffect(()=>{
    if(refreshing)fetchData();
    },[refreshing])
    const fetchData =async () => {
      try{
        console.log("fetching data...");
        setError("");
    setLoading(true);
    const res=await bloomzonlive_api.get("/trueview/");
    if(res?.data?.data)setData(sortObjectsByDate2(res.data.data||[],"createdAt"));
      }
      catch(err:any){
        console.log(err);

        setError(getErrorMessage(err))
      }
      finally{
        setLoading(false);
      }
    }
 
      useEffect(() => {
       fetchData();
      }, []);
    

      const hotTopics=useMemo(()=>{
        return data.slice(0,3)||[]
      },[data])
    const justForYou=useMemo(()=>{
      return data.slice(3,10)||[]
    },[data])
    const toFollowContent=useMemo(()=>{
return data.slice(10,data.length)||[]
    },[data]);
    
    const showVideo=async (item:TrueViewStream)=>{
// (navigation.navigate as any)("ReplayScreen" as never,{item});
  router.push({
           pathname:"/bloomzon-trueview/live-streaming",
           params:{item:JSON.stringify(item)}
        })
    }

  return (
<>
          <View style={styles.section}>
            {error && <View><Text style={{color:Colors.color2,textAlign:"center",width:"100%"}}>{error}</Text></View>}

            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() => {
                router.push(
                  "/bloomzon-trueview/HotTopic",
               )
              }}
            >
              <Text style={styles.sectionTitle}>Hot Topics</Text>
              <Icon
                name="chevron-right"
                size={15}
                color="#000"
                style={styles.chevron}
              />
            </TouchableOpacity>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {loadingTopics ? 
               [1, 2, 3].map((item, index) => (
                     <View key={index} style={styles.hotTopicCard}>
                  <Skeleton
                    height={180}
                    style={styles.topicImage}
                  />
                </View>
               ))
              :hotTopics.map((item, index) => (
                <TouchableOpacity onPress={()=>{showVideo(item)}} key={index} style={styles.hotTopicCard}>
                  <ImageBackground
                              source={{uri:item.coverUrl}}
                    style={styles.topicImage}
                  imageStyle={styles.topicImage}
                  >

                  {/* <Image
                    source={{uri:item.coverUrl}}
                    style={styles.topicImage}
                  /> */}
                  <View style={{height:"100%",width:"100%",padding:10,justifyContent:"flex-end"}}>
                  <Text style={{color:"white",fontSize:14}}>{item.title}</Text>
                  <Text style={{color:"white",fontSize:12}}>{truncateString(item?.description||"",20)}</Text>
                  </View>
                  </ImageBackground>

                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Just for You Section */}
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() =>{
               router.push("/bloomzon-trueview/JustforYou")
              }}
            >
              <Text style={styles.sectionTitle}>Just for you</Text>
              <Icon
                name="chevron-right"
                size={15}
                color="#000"
                style={styles.chevron}
              />
            </TouchableOpacity>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {loadingJustForYou ? [1,2,3,4].map((n,i:number)=>(
                <JustForYouCardSkeleton key={i}/>
  )):
            justForYou.map((row,i) => (
               <JustForYouCard item={row} key={i}/>
              ))}
            </ScrollView>
          </View>

          {/* Who to Follow Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Has to follow</Text>
        <FlatList
      data={loadingToFollow ? [1,2,3,4,5,6] as any: toFollowContent}
      keyExtractor={(_, index) => index.toString()}
      numColumns={2} // 👈 2 items per row
      columnWrapperStyle={{
        flexDirection:"row",
        justifyContent: "space-between", // space between columns
        paddingHorizontal: 10,
        gap:10,
      }}
      style={{
        position:"relative"
      }}
      renderItem={({ item }) =>
        loadingToFollow || typeof item=="number"? (
          <HastoFollowCardSkeleton />
        ) : (
          <HastoFollowCard item={item as TrueViewStream} />
        )
      }
      contentContainerStyle={{
        paddingVertical: 10,
      }}
      showsVerticalScrollIndicator={false}
    />
          </View>
        </>
  )
}

export default Inspiration




const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: GENERAL },
  searchInput: {
    marginTop: 15,
  },
  icon: {
    marginHorizontal: 5,
  },
  categories: {
    flexDirection: "row",
    marginTop: 15,
    backgroundColor: "#fff",
    padding: 16,
  },
  categoryText: {
    fontWeight: "600",
    color: "#333",
    marginRight: 25,
    marginBottom: 5,
  },
  activeTab: {
    color: PRIMARY_COLOR,
    borderBottomWidth: 2,
    borderBottomColor: PRIMARY_COLOR,
    borderBottomEndRadius: 100,
    borderBottomStartRadius: 100,
  },
  section: { marginBottom: 10, backgroundColor: "#fff", paddingLeft: 16 ,gap:10},
  sectionHeader: { flexDirection: "row", justifyContent: "space-between" },
  sectionTitle: {
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 10,
    marginTop: 10,
  },
  folloImage:{
width:170,
height:200,
borderRadius:10
  },
  chevron: {
    marginTop: 15,
    marginRight: 15,
  },
  hotTopicCard: {
    marginRight: 10,
    marginBottom: 20,
     width: 170,
  },
  topicImage: {
    borderRadius: 8,
     height:200,

    width: 170,
  },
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
  cardText: { marginTop: 5, fontSize: 12 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  // gridItem: {
  //   width: "48%",
  //   marginBottom: 10,
  // },
  // gridImage: {
  //   width: "100%",
  //   height: 150,
  //   borderRadius: 8,
  // },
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
    marginTop:10,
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
  followCard: {
    // flexDirection: "row",
    // alignItems: "center",
    // gap:10,
    // justifyContent: "space-between",

    marginBottom: 12,
  },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 30,
    marginRight: 10,
  },
  username: { fontWeight: "600" },
  bio: { fontSize: 12, color: "#777" },
});
export const inspirationStyles=styles;

