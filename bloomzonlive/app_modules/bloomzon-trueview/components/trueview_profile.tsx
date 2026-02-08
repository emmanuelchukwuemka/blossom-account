import { View, Text, TouchableOpacity, Image, Alert, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { TrueViewLiveSession, TrueViewStream } from '../types/trueview.types'
import { ReelUserProfile } from '../../types/reels.profile'
import { Colors } from '../../../constants/Colors'
import { bloomzonSellerAppApi } from '../../../configs/sellerAppApi'
import { getErrorMessage, truncateString } from '../../../logics/date'
import { Store } from '../../types/product.interface'
import { router } from 'expo-router'

interface props {
    item:TrueViewStream | TrueViewLiveSession,
    user:any,
    storeDetails:Store | null
}
const Trueview_profile:React.FC<props> = ({item,user,storeDetails}) => {

      const [loading,setLoading]=useState<boolean>(false);
        const [following,setFollowing] = useState<boolean>(false);
        const [profile,setProfile]=useState<ReelUserProfile>();
    const textColor=Colors.white
    
    const [followLoading,setFollowLoading]=useState<boolean>(false);
    
        const handleFollow = async () => {
            try{
                setFollowLoading(true);
                  console.log({
                        followingId:item.userId,
    followerId:user?.id
                    })
    
                if(!following){
                  console.log("following user");
    const res=await bloomzonSellerAppApi.post("/api/v1/reels/follow-page",{
    followingId:item.userId,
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
    followingId:item?.userId.toString(),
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
                console.log(getErrorMessage(err));
    Alert.alert(getErrorMessage(err));
            }
            finally{
    setFollowLoading(false);
            }
        }
    const fetchSellerProfile=async ()=>{
        try{
            setLoading(true);
    const res=await bloomzonSellerAppApi.get("/api/v1/reels/profile/"+item.userId);
    if(res.data.data){
        setProfile(res.data.data)
    }
    // this the person that owns the item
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
    const res=await bloomzonSellerAppApi.get("/api/v1/reels/check-follow-status/"+user?.id+"/"+item.userId);
    console.log(res.data);
    setFollowing(res?.data?.data?.isFollowing ? true:false);
    setCheckingStatus({status:false,checked:true});
    
        }
        catch(err:any){
    setCheckingStatus({status:false,checked:false});
            console.log("checking follow status err:",getErrorMessage(err),err)
        }
        finally{
    // setCheckingStatus({status:false,checked:false})
        }
    }
    
    useEffect(()=>{
    if(item){
        fetchSellerProfile();
    }
    
    },[item]);
    useEffect(()=>{
    if(item){
        checkFollowStatus()
    }
    },[item])

  return (
     <View style={styles.storeInfo}>
                <TouchableOpacity
                  style={styles.storeActions}
                  onPress={() =>{
if(!storeDetails)return;
                  router.push({
                      pathname:"/bloomzon-trueview/StoreDetails",
                      params:{item:JSON.stringify(storeDetails),video:JSON.stringify(item)}
                  })
                  }}
                >
                  <Image
                    source={{ uri: item.profile?.profilePicture || "" }}
                    style={styles.logo}
                  />
                  <View style={styles.storeTextWrap}>
                    <Text style={styles.storeTitle}>{truncateString(item?.profile?.fullName||"",16)}</Text>
                    <Text style={styles.storeSub}>{item?.profile?.businessLocation}</Text>
                  </View>
                </TouchableOpacity>
                {checkingStatus.checked &&<TouchableOpacity onPress={()=>handleFollow()} style={[styles.followBtn,following &&{backgroundColor:"rgba(111, 102, 21, 0.72)",borderWidth:2,borderColor:"white"}]}>
                  <Text style={[styles.followText,followLoading &&{opacity:1.7},following &&{color:"white"}]}>{followLoading ? "...":following ? "Following" : "Follow"}</Text>
                </TouchableOpacity>}
              </View>
  )
}

const styles = StyleSheet.create({
  storeInfo: {
    width: "70%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    borderRadius: 30,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "rgba(255,255,255,0.14)",
    alignItems: "center",
  },
  logo: { width: 36, height: 36, borderRadius: 18 },
  storeTextWrap: { marginLeft: 10 },
  storeTitle: { color: "#fff", fontWeight: "700", fontSize: 13 },
  storeSub: { color: "#fff", opacity: 0.9, fontSize: 11 },
  storeActions: { flexDirection: "row" },
  followBtn: {
    backgroundColor: "#FF7A00",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
    marginRight: 8,
    marginLeft: 12,
  },
  followText: { color: "#fff", fontWeight: "600", fontSize: 13 },
  visitBtn: {
    borderColor: "#fff",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    backgroundColor: "transparent",
    marginRight: 12,
  },
  visitText: { color: "#fff", fontSize: 12 },
});

export default Trueview_profile
