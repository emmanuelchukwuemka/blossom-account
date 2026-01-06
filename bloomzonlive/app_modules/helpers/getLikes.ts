import { bloomzonSellerAppApi } from "../../configs/sellerAppApi";

export const getLikes=async (token:string="",storeId:string)=>{
  try{
const res=await bloomzonSellerAppApi.get("/api/v1/reels/likes/"+storeId,{
  headers:{
    Authorization:"Bearer "+token
  }
});
return res.data
  }
  catch(err:any){
console.log("geting likes error",err);
return []
  }
}