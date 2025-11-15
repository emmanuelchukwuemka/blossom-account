import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, FlatList, Image, Alert, Linking } from "react-native";
import Modal from "react-native-modal";
import { Colors } from "../../../constants/Colors";
import useNavBottomHeight from "../../../hooks/useNavBottomHeight";
import { formatToDollars } from "../../../logics/format";
import { formatToNaira } from "../../../logics/lib";
import { BidShow, bidShowProducts } from "../types/types";
import { MaterialCommunityIcons, MaterialIcons, Octicons } from "@expo/vector-icons";
import colors from "native-base/lib/typescript/theme/base/colors";
import ListingProductCard from "./ListingProductCard";
import { height } from "../../../glob/style";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";
import { ReelUserProfile } from "../../types/reels.profile";
import useUser from "../../../hooks/useUser";
import { bloomzonSellerAppApi } from "../../../configs/sellerAppApi";
import { getErrorMessage } from "../../../logics/date";

interface ListingProps {
  open: boolean;
  onClose: () => void;
  BidShow:BidShow,
  profile:ReelUserProfile
}
const BidShowMoreOptionsModal: React.FC<ListingProps> = ({ open, onClose,BidShow,profile }) => {

    const bottomHeight=useNavBottomHeight();
    const [following,setFollowing]=useState<boolean>(false);
const [followLoading,setFollowLoading]=useState<boolean>(false);
const {user,token}=useUser();


 const handleFollow = async () => {
        try{
            setFollowLoading(true);
              console.log({
                    followingId:BidShow?.sellerId,
followerId:user?.id
                })

            if(!following){
              console.log("following user");
const res=await bloomzonSellerAppApi.post("/api/v1/reels/follow-page",{
followingId:BidShow?.sellerId,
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
followingId:BidShow?.sellerId.toString(),
followerId:user?.id.toString()
},{
    headers:{
        "Content-Type":"application/json",
        "Authorization":`Bearer ${token}`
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
const [hasChecked,setHasChecked]=useState<boolean>(false);

    const checkFollowStatus=async ()=>{
        try{
            console.log("checking follow status...")
    const res=await bloomzonSellerAppApi.get("/api/v1/reels/check-follow-status/"+user?.id+"/"+BidShow?.sellerId);
    console.log(res.data);
    setFollowing(res?.data?.data?.isFollowing ? true:false);
    setHasChecked(true);
    
        }
        catch(err:any){
            console.log("err:",getErrorMessage(err),err)
        }
        finally{
    // setHasChecked(true);
        }
    }

    useEffect(()=>{
if(BidShow && !hasChecked){
  checkFollowStatus();
}
    },[BidShow,hasChecked]);


  return (
    <Modal
      isVisible={open}
      onBackdropPress={onClose}
      onSwipeComplete={onClose}
      swipeDirection="down"
      style={styles.modal}
    >

      <View style={styles.container}>
      
      <View style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexDirection:"row",marginBottom:20}}>
<Text style={styles.header}>{"More Options"}</Text>

<TouchableOpacity onPress={()=>{
    onClose();
}} style={{position:"absolute",right:0,top:0}}>
<MaterialCommunityIcons name="close" size={24} color="black" />
    </TouchableOpacity>
</View>


<View style={{display:"flex",alignItems:"center",flexDirection:"row",justifyContent:"space-between",gap:10,marginBottom:20}}>
    <View style={{display:"flex",alignItems:"center",gap:10,flexDirection:"row"}}>
    <Image 
     style={{
        width:40,
        height:40,
        borderRadius:20,
        backgroundColor:"#eee",
        marginBottom:10
    }}
    source={{uri:profile?.profilePicture||avater
     }}
    
    />
    <Text>@{profile?.pageName||profile?.fullName||"Unknown"}</Text>
    </View>

    <TouchableOpacity  style={[styles.followButton,following && styles.followingButton]} onPress={()=>{
      handleFollow()
    }}>
      {followLoading? <Text  style={{color:following ? "black":"white",fontWeight:"bold"}}>...</Text>:<Text style={{color:following ? "black":"white",fontWeight:"bold"}}>{following ? "Following":"Follow"}</Text>}

    
    </TouchableOpacity>


</View>

<View style={{backgroundColor:"#efebebff",width:"100%",height:3}}/>

<TouchableOpacity onPress={()=>{
  Linking.openURL("https://bloomzon.com/terms/bidshow")
}} style={{padding:15,display:"flex",alignItems:"center",justifyContent:"flex-start",flexDirection:"row",width:"100%",gap:10}}>
<MaterialIcons
name="my-library-books"
size={30}
/>
<Text style={{fontSize:16}}>Terms of Services</Text>
    </TouchableOpacity>

    <TouchableOpacity style={{padding:15,display:"flex",alignItems:"center",gap:10,justifyContent:"flex-start",flexDirection:"row",width:"100%"}}>
<MaterialIcons
name="info-outline"
size={30}
color={Colors.red}
/>
<Text style={{fontSize:16,color:Colors.red}}>Report this bidshow</Text>
    </TouchableOpacity>


<View style={{height:bottomHeight}}></View>
      </View>

    </Modal>
  );
};

export default BidShowMoreOptionsModal;

const styles = StyleSheet.create({
  modal: {
    justifyContent: "flex-end",
    margin: 0,
  },
  container: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    paddingBottom:20,
    borderTopRightRadius: 20,
  },
  header: {
    alignItems: "center",
    fontWeight:"bold",
    fontSize:20
  },
  dragHandle: {
    width: 50,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#ccc",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  actionButton:{
    borderRadius:10,
    width:50,
    height:50,
    display:"flex",
    justifyContent:"center",
    alignContent:"center"
  },
  followButton:{
    backgroundColor:Colors.primary,
    padding:14,
    paddingVertical:5,
    borderRadius:30
  },
  followingButton:{
    backgroundColor:'#e2dddd2d',
    borderWidth:2,
    borderColor:Colors.primary,
    padding:14,
    borderRadius:30

  }
});
