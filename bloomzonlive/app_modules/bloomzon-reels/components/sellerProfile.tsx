import { View, Text, StyleSheet, Image, TouchableOpacity, Alert, ActivityIndicator, Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import globStyle from '../../../glob/style';
import { Colors } from '../../../constants/Colors';
import { Octicons } from '@expo/vector-icons';
import { getErrorMessage } from '../../../logics/date';
import { BloomzonReels } from '../types/reels.types';
import { bloomzonSellerAppApi } from '../../../configs/sellerAppApi';
import { ReelUserProfile } from '../../types/reels.profile';
import Skeleton from '../../../utils/skeleton';
import SellerProfileSkeleton from './SellerProfileSkeleton';
import { router } from 'expo-router';
interface props{
    reel:BloomzonReels,
    user:any,
    isActive:boolean
}
const SellerProfile:React.FC<props> = ({reel,user,isActive}) => {
    const [loading,setLoading]=useState<boolean>(false);
    const [following,setFollowing] = useState<boolean>(false);
    const [profile,setProfile]=useState<ReelUserProfile>();
const textColor=Colors.white

const [followLoading,setFollowLoading]=useState<boolean>(false);

    const handleFollow = async () => {
        try{
            setFollowLoading(true);
              console.log({
                    followingId:reel.userId,
followerId:user?.id
                })

            if(!following){
              console.log("following user");
const res=await bloomzonSellerAppApi.post("/api/v1/reels/follow-page",{
followingId:reel.userId,
followerId:user?.id
},{
    headers:{
        "Content-Type":"application/json",
        "Authorization":`Bearer ${user?.token}`
    }
});
            }
            else{
const res=await bloomzonSellerAppApi.post("/api/v1/reels/unfollow-page",{
followingId:reel?.userId?.toString(),
followerId:user?.id.toString()
},{
    headers:{
        "Content-Type":"application/json",
        "Authorization":`Bearer ${user?.token}`
    }
});
            }
        setFollowing(!following);

        }
        catch(err:any){
            console.log(err.response.data);
Alert.alert("Unfollow not succcessful","Something went wrong please try again");
        }
        finally{
setFollowLoading(false);
        }
    }
const fetchSellerProfile=async ()=>{
    try{
        setLoading(true);
const res=await bloomzonSellerAppApi.get("/api/v1/reels/profile/"+reel.userId);
if(res.data.data){
    setProfile(res.data.data)
}
// this the person that owns the reel
    }
    catch(err:any){
console.log(err)
    }
    finally{
setLoading(false);
    }
}

const [checkingStatus,setCheckingStatus]=useState<{status:"loading"|boolean,checked:boolean}>({
    status:false,
    checked:false
});

const checkFollowStatus=async ()=>{
    try{
        console.log("checking follow status...")
        if(checkingStatus.checked)return
setCheckingStatus((prev)=>({...prev,status:'loading'}));
const res=await bloomzonSellerAppApi.get("/api/v1/reels/check-follow-status/"+user?.id+"/"+reel.userId);
console.log(res.data);
setFollowing(res?.data?.data?.isFollowing ? true:false);
setCheckingStatus({status:false,checked:true});

    }
    catch(err:any){
setCheckingStatus({status:false,checked:false});
        console.log("err:",getErrorMessage(err),err)
    }
    finally{

    }
}

useEffect(()=>{
if(reel){
    fetchSellerProfile();
}

},[reel]);
useEffect(()=>{
if(reel && isActive){
    checkFollowStatus()
}
},[reel,isActive])
if(loading )return <SellerProfileSkeleton/>
  return (
    <View style={[
            globStyle.flexItem,
            globStyle.alignCenter,
            globStyle.flexBetween,
styles.Xcontainer,{
    zIndex:2
}
        ]}>
        <Pressable onPress={()=>{
            router.push({
               pathname:"/bloomzon-reels/user_profile",
                params:{
                    sellerId:reel.userId}
            })
        }} style={[
            globStyle.flexItem,
            globStyle.alignCenter,
            globStyle.flexGap10
        ]}>
            <Image source={{ uri: profile?.profilePicture }} style={styles.image} />

            <View>
                <Text style={{color:textColor}}>{profile?.pageName}</Text>
                <View style={[globStyle.flexItem, globStyle.alignCenter, globStyle.flexRow, { gap: 4 }]}>
                <Text style={{color:textColor}}>{"Location"} </Text>
                <Octicons name="dot-fill" size={16} color={Colors.white} />
                <Text style={{color:textColor}}>{profile?.businessLocation||""} </Text>
                </View>

            </View>
        </Pressable>
        {!checkingStatus.checked && checkingStatus.status==="loading"? <Skeleton height={30} style={{borderRadius:30}} width={80} />:  <TouchableOpacity disabled={followLoading} style={[following ? styles.following : styles.follow]} onPress={handleFollow}>
            {followLoading ? <ActivityIndicator size={20} color={Colors.white} /> : <Text style={{
                textAlign:'center',
                color: following ? Colors.darkGray : Colors.white
            }}>{following ? "Following" : "Follow"}</Text>}
        </TouchableOpacity>}
    </View>
  )
}
const styles=StyleSheet.create({

image:{
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor:"rgba(239, 240, 240, 0.3)"
},
follow:{
    backgroundColor:Colors.yellow,
    paddingHorizontal: 22,
    paddingVertical:5,
    marginRight:10,
    borderRadius: 30,
    elevation: 2
},
following:{
    backgroundColor: 'rgba(255, 255, 255, 0)',
    borderColor:'#f6f2f2',
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical:5,
    borderRadius: 30,
    marginRight:10,
    elevation: 2,
},
Xcontainer:{
    padding:5,
    borderRadius:30,
    backgroundColor:"rgba(255, 255, 255, 0.3)",
    maxWidth:'100%'
}

}

)

export default SellerProfile