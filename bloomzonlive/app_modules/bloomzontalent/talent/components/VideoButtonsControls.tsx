import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { talentCatchStyles } from "../style";
import globStyle, { iconButtonStyle, width } from "../../../../glob/style";
import { BR } from "../../../../utils/height";
import { AntDesign, Feather, FontAwesome, MaterialIcons, SimpleLineIcons } from "@expo/vector-icons";
import { setBottomSheet } from "../../../../redux/slices/blozomSearchSlice";
import { useDispatch, useSelector } from "react-redux";
import { formatString } from "../../../blozomSearch/components/categories-component/category-item";
import { parse, truncateString } from "../../../../logics/date";
import { Rating, AirbnbRating } from 'react-native-elements';
import { blozomTalentState, setCurrentVideo, setCurrentVideosList } from "../../../../redux/slices/bloomzonTalentSlice";
import { shareFile } from "../logics/shareFile";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../../../configs/api";
import { Colors } from "bloomzonlive/constants/Colors";
import useUser from "bloomzonlive/hooks/useUser";

export interface SessionReview {
  id: number;
  text: string;
  rating: number;        // 1–5 (or whatever range you use)
  userId: number;
  userName:string,
  avatar:string,
  sessionId: number;
  createdAt: string;     // ISO date string from DB
  updatedAt: string;
}


export const ViewButtonsControls =memo(() => {
  const {CurrentSession,currentVideo,currentVideosList}=useSelector((root:{bloomzonTalent:blozomTalentState})=>root.bloomzonTalent)

  const tags=[(CurrentSession?.minYearOld||13)+"+", "UHD", "X-RAY", "HDR"]
const [likeStatus,setLikeStatus]=useState<"like" | "dislike">()

  const renderFormattedText = useCallback((text: string) => {
    const { firstLine, secondLine } = formatString(text);


    
    return (
      <View style={styles.textContainer}>
        <Text style={[styles.text]}>{firstLine}</Text>
        {secondLine && (
          <Text style={styles.text}>{truncateString(secondLine||"", 10)}</Text>
        )}
      </View>
    );
  },[]);



 




const {user,token}=useUser();
const [likedVideos,setLikedVideos]=useState<string[]>([]);
const [disLikedVideos,setDisLikedVideos]=useState<string[]>([]);
const [watchList,setWatchList]=useState<string[]>([]);




  const buttons = useMemo(() => {
    return [
      {
        icon: <MaterialIcons style={{ fontSize: 20}} name="replay" />,
        name: renderFormattedText("Start Over"),
        click: () => {
          dispatch(setCurrentVideosList("videos"));
          dispatch(setCurrentVideo(CurrentSession?.videos[0]||null));
        },
      },
      {
        icon: watchList.includes(CurrentSession?.id?.toString()||"") ? <FontAwesome style={{ fontSize: 20 }} name="check-circle" color={Colors.color2} /> :<Feather style={{ fontSize: 20 }} name="plus" />,
        name: watchList?.includes(CurrentSession?.id?.toString()||"")? "Added":"Watch List",
        click: () => {
         setWatchList(watchList?.includes(CurrentSession?.id?.toString()) ? watchList?.filter((e)=>e!==CurrentSession?.id?.toString()||""): [...(watchList||[]),CurrentSession?.id?.toString()||""]);

        },
      },
      {
        icon:  <FontAwesome style={{ fontSize: 20 }} name={likeStatus=='like' ? "thumbs-up":'thumbs-o-up'} />,
        name: "Like",
        click: () => {
          if(!likedVideos?.includes(CurrentSession?.id?.toString()||"")){
          setLikeStatus('like')
          likedVideos?.push(CurrentSession?.id.toString()||"");
          setLikedVideos([...(likedVideos||[])]);
           setDisLikedVideos(disLikedVideos?.filter((e)=>e!==CurrentSession?.id?.toString()||""));
          }
        },
      },
      {
        icon: <FontAwesome style={{ fontSize: 20 }} name={likeStatus=='dislike' ? "thumbs-down":'thumbs-o-down'} />,
        name: "Not for me",
        click: () => {
       
          if(!disLikedVideos?.includes(CurrentSession?.id?.toString()||"")){
            setLikeStatus('dislike')
            disLikedVideos?.push(CurrentSession?.id?.toString()||"");
            setDisLikedVideos([...(disLikedVideos||[])])
            //remove like
            setLikedVideos(likedVideos?.filter((e)=>e!==CurrentSession?.id?.toString()||""));

            }
        },
      },
      {
        icon: <MaterialIcons style={{ fontSize: 20 }} name="celebration" />,
        name: renderFormattedText("Watch Party"),
        click: () => {
          dispatch(setCurrentVideosList("WatchParty"))
        },
      },
      {
        icon: <Feather style={{ fontSize: 20 }} name="share-2" />,
        name: "Share",
        click: () => {
          if(currentVideo)shareFile(currentVideo.url)
        },
      },
      {
        icon: <SimpleLineIcons style={{ fontSize: 20 }} name="social-youtube" />,
        name: "Trailer",
        click: () => {
          dispatch(setCurrentVideosList("trailers"))
        },
      },
    ];
  }, [likeStatus,likedVideos,disLikedVideos,watchList]);

  const [pressedButtonIndex, setPressedButtonIndex] = useState<number | null>(
    null
  );
  const dispatch = useDispatch();

const fetchLikeVideos=async ()=>{
  try{
  if(!user?.id){
const likedVideos=await AsyncStorage.getItem("likedVideos");
const disLikedVideos=await AsyncStorage.getItem("disLikedVideos");
const watchList=await AsyncStorage.getItem("watchList");
setLikedVideos(JSON.parse(likedVideos||"[]"));
setDisLikedVideos(JSON.parse(disLikedVideos||"[]"));
setWatchList(JSON.parse(watchList||"[]"));
//try loading from server if user is login
  }
  else{
    console.log("fetching from server...")
const res=await api.get("/bloomzon-talent/likes-data/"+user?.id.toString(),{
  headers:{
    "Authorization":"Bearer "+token
  }
});
 const data=res.data?.data;
setLikedVideos(parse(data.likedVideos));
setDisLikedVideos(parse(data.disLikedVideos));
setWatchList(parse(data.watchList));
  }
}
catch(err:any){
console.error("fetch likes error:",err);
}
}
const storeLikeVideos=async ()=>{
  try{
  await AsyncStorage.setItem("likedVideos",JSON.stringify(likedVideos));
  await AsyncStorage.setItem("disLikedVideos",JSON.stringify(disLikedVideos));
  await AsyncStorage.setItem("watchList",JSON.stringify(watchList));
  if(user?.id){
  const res=await api.put("/bloomzon-talent/likes-data/",{
likedVideos:likedVideos,
disLikedVideos:disLikedVideos,
watchList:watchList,
userId:user?.id.toString()
  },{
    headers: {
      'Content-Type': 'application/json',
      "Authorization":"Bearer "+token
    },
  });

  console.log(res.data);
  }
  else{
    //ignore server sync when user is not logged in
  }
  }
  catch(err:any){
    console.error("store likes error:",err);
    Alert.alert(err.message ||"Something went wrong")
  }
  }
useEffect(()=>{
fetchLikeVideos();
},[])

useEffect(()=>{
 if(Array.isArray(disLikedVideos) && Array.isArray(likedVideos)){
  storeLikeVideos();
  const t=likedVideos.includes(CurrentSession?.id.toString()||"")
  if(t)setLikeStatus("like")
  const t2=disLikedVideos.includes(CurrentSession?.id?.toString()||"")
  if(t2)setLikeStatus("dislike")
    if(!t && !t2)setLikeStatus(undefined);
 }
},[disLikedVideos,likedVideos,CurrentSession,watchList])
const [reviews,setReviews]=useState<SessionReview[]>([]);
const fetchReviews=async (id:string)=>{
  try{
const res=await api.get("/bloomzon-talent/VideoReviews/"+id,{
  headers:{
    Authorization:"Bearer "+token
  }
});
// console.log('reviews data is here:',res.data);
setReviews(res.data.data)

  }
  catch(err:any){
console.error("failed to load reviews",err);
  }
}

useEffect(()=>{
if(CurrentSession)fetchReviews(CurrentSession?.id.toString());
},[CurrentSession]);

const totalReviews=reviews.length;
const averageRating =
  totalReviews === 0
    ? 0
    : (
        reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
        totalReviews
      ).toFixed(1);

  return (
    <View>
      <View style={[globStyle.flexItem, globStyle.alignCenter, { gap: 5 }]}>
      <BR height={5} />
        {tags.map((e: string, i: number) => (
          <View
            key={i}
            style={[talentCatchStyles.badge, { backgroundColor: "#E4E4E4" }]}
          ><Text
              style={{
                textAlign: "center",
                color: "#707070",
                fontWeight: "condensedBold",
              }}
            >
              {e}
            </Text>
          </View>
        ))}
      </View>
      <BR height={10} />
      <ScrollView horizontal style={[{width:width}]}>
        <View style={[globStyle.flexItem,globStyle.alignCenter]}>
      {buttons.map((e,i:number) => {
        return (
          <TouchableOpacity key={i} onPress={e.click} style={{width:Math.floor(width/4.8)}}>
            <View style={[globStyle.flexItem,{alignSelf:"flex-start",paddingLeft:i==0? 20:27,paddingRight:27,justifyContent:"center",flexDirection:"row",width:"100%"}]}>{e.icon}</View><Text style={{textAlign:"center"}}>{e.name}</Text>
          </TouchableOpacity>
        );
      })}
      </View>
      </ScrollView>
      <BR height={15}/>
<Text>
    {CurrentSession?.description ? CurrentSession?.description:`   Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tenetur impedit consequuntur vero ut soluta. Illo quasi, deleniti ea quisquam, architecto placeat, labore qui laudantium in voluptates dicta consequuntur. Cupiditate, debitis!`}
</Text>
<BR height={5}/>
<View style={{gap:5,alignItems:"center",justifyContent:"flex-start",display:"flex",flexDirection:"row"}}>
<Rating
  imageSize={20}
  readonly
  startingValue={averageRating}
  
/>  
<Text>({(reviews.length).toString()||0})</Text>
</View>
    </View>
  );
});

const styles = StyleSheet.create({
  textContainer: {
  
    textAlign: "center",
    display: "flex",
    alignItems: "center",
  },
  text: {
  
    textAlign: "center",
    display: "flex",
    flexWrap: "wrap",
    width: "100%",
  },
});
