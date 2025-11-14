import { Alert } from "react-native";
import { bloomzonSellerAppApi } from "../../configs/sellerAppApi";
import { getErrorMessage } from "../../logics/date";

export const toggleLike = async (itemId:string, userId:string,liked:boolean,token:string) => {
  try{
    if(liked){
      const res=await bloomzonSellerAppApi.post("/api/v1/reels/unlike/"+itemId,{
        reelId:itemId,
        userId
      },{
        headers:{
          "Content-Type":"application/json",
          "Authorization":`bearer ${token}`
        }
      });
      //if success
      return true
  
    } else {
      const res=await bloomzonSellerAppApi.post("/api/v1/reels/like/"+itemId,{
        reelId:itemId,
        userId:userId.toString()||""
      },{
        headers:{
          "Content-Type":"application/json",
          "Authorization":`bearer ${token}`
        }
      });
      return true
    }
  } catch(err:any){
    console.log('like reel error',err);
    Alert.alert(getErrorMessage(err));
  }
}
