import { View, Text, StyleSheet, FlatList, Share, Alert } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ReelUserProfileSkeleton from './ReelUserSkeleton'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import useUser from '../../../hooks/useUser'
import { ReelUserProfile } from '../../types/reels.profile'
import { bloomzonSellerAppApi } from '../../../configs/sellerAppApi'
import { getErrorMessage, parse } from '../../../logics/date'
import HeaderBar from '../../bloomzon-tv/components/headerBar'
import Header from '../../../utils/Header'
import Banner from '../profile/banner'
import ProfileFrontButtons from '../profile/profileFrontButtons'
import ReelsGrid from '../profile/profileUserReelsList'
import SearchInput from '../profile/SearchInput'
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router'
// import * as Sharing from 'expo-sharing';
const ReeluserProfile:React.FC = () => {
    const [profile,setProfile]=useState<ReelUserProfile>();
    const top=useSafeAreaInsets();
    const [loading,setLoading]=useState<boolean>(true);
    const [error,setError]=useState<string>("");
    const {user}=useUser();
  const params=useLocalSearchParams();
    const {sellerId}=parse(params)
    const token="";
    const [isFollowing,setIsFollowing]=useState<boolean>(false);




    const checkFollowStatus=async ()=>{
        try{
            console.log("checking follow status...")
    const res=await bloomzonSellerAppApi.get("/api/v1/reels/check-follow-status/"+user?.id+"/"+profile?.userId);
    console.log(res.data);
    setIsFollowing(res?.data?.data?.isFollowing ? true:false);
    
        }
        catch(err:any){
            console.log("err:",getErrorMessage(err),err)
        }
        finally{
    
        }
    }
    useEffect(()=>{
if(profile)checkFollowStatus();
    },[profile])
    
const [search,setSearch]=useState<string>("");
    const [loadingFollow,setLoadingFollow]=useState<boolean>(false);
     const handleFollow = async () => {
      if(!user || !profile)return
            try{
                
              setLoadingFollow(true)
                if(!isFollowing){
                  console.log("following user");
    const res=await bloomzonSellerAppApi.post("/api/v1/reels/follow-page",{
    followingId:profile?.userId||"",
    followerId:user?.id
    },{
        headers:{
            "Content-Type":"application/json",
            "Authorization":`Bearer ${token}`
        }
    });
                }
                else{
    const res=await bloomzonSellerAppApi.post("/api/v1/reels/unfollow-page",{
    followingId:profile?.userId.toString()||"",
    followerId:user?.id.toString()
    },{
        headers:{
            "Content-Type":"application/json",
            "Authorization":`Bearer ${token}`
        }
    });
                }
            setIsFollowing(!isFollowing);
    
            }
            catch(err:any){
                console.log(getErrorMessage(err));
    Alert.alert(getErrorMessage(err));
            }
            finally{
              setLoadingFollow(false);
              console.log("follow handle operation completed")
            }
        }

    const fetchProfile=async()=>{

        try{
        setLoading(true);
            console.log("getting profile for user:",sellerId);
const res=await bloomzonSellerAppApi.get("/api/v1/reels/profile/"+sellerId,{
    headers:{
        Authorization:`Bearer ${token}`
    }
});
if(res.data.success){
    if(res.data.data.nouser){
        router.back();
    }
    else{
        setProfile(res.data.data);
    }
}
        }
catch(err:any){
    console.log(err.response?.status)
            // setError(`$${getErrorMessage(err)}`)
setError(getErrorMessage(err))
}
finally{
setLoading(false);
}   
    }

    useEffect(()=>{
if(sellerId)fetchProfile();
    },[sellerId]);

useFocusEffect(useCallback(()=>{
if(!profile)fetchProfile();
},[profile,user]))

const share=async ()=>{
    const shareOptions={
        message: `Checkout my bloomzon reels profile https://bloomzon.com/reels/${user?.id}`,
        url: `https://bloomzon.com/reels/${user?.id}`,
        title: "Share Bloomzon Reels Profile"
    }
        try {
            const result = await Share.share(shareOptions);
            if (result.action === Share.sharedAction) {
              if (result.activityType) {
                // shared with activity type of result.activityType
              } else {
                // shared
              }
            } else if (result.action === Share.dismissedAction) {
              // dismissed
            }
          } catch (error) {
        Alert.alert("Error",getErrorMessage(error));
          }
    
}

// const headerButtons=useMemo(()=>{
// return [
//   {
//     name:"All",
//     onPress:()=>{
//       console.log("ALl")
//     }
//   }
// ]
// },[]);

if(loading || !profile )return <ReelUserProfileSkeleton/>

  return (
    <View style={{
    backgroundColor: "#fff",
    }}>
        <View style={{height:top.top, backgroundColor: "#A6E0DC",}}/>
        {/* this header should be changed */}
      <HeaderBar title="" onBack={()=>router.back()} onSearchTab={()=>{
        console.log("Search...")
      }}  />

        <FlatList data={[1]} renderItem={()=>{

            return<>
              <Banner profile={profile}/>
      {/* the banner took space of 50px */}
      <View style={{height:60}}/>
      <View style={{
        display:'flex',
        justifyContent:"center",
        alignItems:'flex-start',
        paddingLeft:20
      }}>
        <Text style={{...styles.title}}>{profile.pageName}</Text>
        <View style={{height:10}}></View>
        <Text style={{...styles.subTitle}}>{profile.bio}</Text>
         <View style={{height:5}}></View>
      </View>
      {/* draw a line */}
      <View style={{height:10,borderBottomWidth:1,borderBottomColor:'#ddd'}}/>
      <ProfileFrontButtons 
   
loadingFollow={loadingFollow}
   onExternal={()=>{
    share();
   }}
   onFollow={()=>{
handleFollow()
   }}
onSocialPress={(platform)=>{
  console.log(platform)
}}
following={isFollowing}

      
      
      />


<SearchInput placeholder='Search Reels'
value={search}
setValue={setSearch}
/>
      <ReelsGrid onReelPress={(reel)=>{
        router.push({pathname:"/bloomzon-reels/view",
          params:{item:JSON.stringify(reel)} as any
      });

      }} profile={profile} search={search}/>
<View style={{height:200}}/>
</>
        }}/>
    </View>
  )
}

const styles=StyleSheet.create({
title:{
        fontWeight:"bold",
        fontSize:20,
        textAlign:"left",
        maxHeight:"80%"
    },
    subTitle:{
        fontSize:18,
        textAlign:"center",
        maxWidth:"80%",
    color: "#555",
    }
})
export default ReeluserProfile