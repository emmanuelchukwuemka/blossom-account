import { bloomzonSellerAppApi } from "../../configs/sellerAppApi";

export const checkIfLiked=async (storeId:string,userId:string,token:string)=>{
  try{
const res=await bloomzonSellerAppApi.post("/api/v1/reels/check-like/"+storeId,{
  reelId:storeId,
  userId:userId
},{
  headers:{
    "Content-Type":"application/json",
    "Authorization":`Bearer ${token}` 
  }
})
return (res?.data?.isLiked ? true:false);
  }
  catch(err:any){
    console.log('like check error',err)
    return false
  }
}