import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { talentCatchStyles } from "../style";
import globStyle, { iconButtonStyle, width } from "../../../../glob/style";
import { BR } from "../../../../utils/height";
import { AntDesign, Feather, MaterialIcons, SimpleLineIcons } from "@expo/vector-icons";
import { setBottomSheet } from "../../../../redux/slices/blozomSearchSlice";
import { useDispatch, useSelector } from "react-redux";
import { formatString } from "../../../blozomSearch/components/categories-component/category-item";
import { truncateString } from "../../../../logics/date";
import { Rating, AirbnbRating } from 'react-native-elements';
import { blozomTalentState, setCurrentVideo, setCurrentVideosList } from "../../../../redux/slices/bloomzonTalentSlice";
import { shareFile } from "../logics/shareFile";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../../../../configs/api";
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
  const likeSeverRequest=async ()=>{
    try{
    const res = await api.put(
      `/SessionForMe/${CurrentSession?.id||""}/?videoId=${currentVideo?.id||""}&listName=${ currentVideosList|| ""}`
    );
    }
    catch(err){
      console.log({err})
    }
    finally{
      console.log("complete operations")
    }
  }



  const disLikeSeverRequest=async ()=>{
    try{
    const res = await api.put(
      `/SessionNotForMe/${CurrentSession?.id||""}/?videoId=${currentVideo?.id||""}&listName=${ currentVideosList|| ""}`
    );
    }
    catch(err){
      console.log({err})
    }
    finally{
      console.log("complete operations")
    }
  }
  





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
        icon: <Feather style={{ fontSize: 20 }} name="plus" />,
        name: "WatchList",
        click: () => {
          console.log("");
        },
      },
      {
        icon: <AntDesign style={{ fontSize: 20 }} name={likeStatus=='like' ? "like1":'like2'} />,
        name: "Like",
        click: () => {
          if(!likedVideos?.includes(CurrentSession?.id?.toString()||"")){
          setLikeStatus('like')
          likedVideos?.push(CurrentSession?.id.toString()||"");
          setLikedVideos([...(likedVideos||[])]);
           likeSeverRequest()
           setDisLikedVideos(disLikedVideos?.filter((e)=>e!==CurrentSession?.id?.toString()||""));
          }
        },
      },
      {
        icon: <AntDesign style={{ fontSize: 20 }} name={likeStatus=='dislike' ? "dislike1":'dislike2'} />,
        name: "Not for me",
        click: () => {
       
          if(!disLikedVideos?.includes(CurrentSession?.id?.toString()||"")){
            setLikeStatus('dislike')
            disLikedVideos?.push(CurrentSession?.id?.toString()||"");
            setDisLikedVideos([...(disLikedVideos||[])])
            //remove like
            setLikedVideos(likedVideos?.filter((e)=>e!==CurrentSession?.id?.toString()||""));
           disLikeSeverRequest()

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
  }, [likeStatus]);

  const [pressedButtonIndex, setPressedButtonIndex] = useState<number | null>(
    null
  );
  const dispatch = useDispatch();


const [likedVideos,setLikedVideos]=useState<string[]>();
const [disLikedVideos,setDisLikedVideos]=useState<string[]>();
const fetchLikeVideos=async ()=>{
const likedVideos=await AsyncStorage.getItem("likedVideos");
const disLikedVideos=await AsyncStorage.getItem("disLikedVideos");
setLikedVideos(JSON.parse(likedVideos||"[]"));
setDisLikedVideos(JSON.parse(disLikedVideos||"[]"));
}
const storeLikeVideos=async ()=>{
  try{
    console.log(likedVideos,disLikedVideos);
  await AsyncStorage.setItem("likedVideos",JSON.stringify(likedVideos));
  await AsyncStorage.setItem("disLikedVideos",JSON.stringify(disLikedVideos));
  }
  catch(err:any){
    console.log(err);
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
},[disLikedVideos,likedVideos,CurrentSession])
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
  startingValue={5676}
  
/>  
<Text>({(3545).toString()})</Text>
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
