import React, { useEffect, useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
import { BidShow, bidshow_live_orders, bidShowProducts } from "../types/types";
import useUser from "../../../hooks/useUser";
import { getErrorMessage, parse } from "../../../logics/date";
import { formatToDollars } from "../../../logics/format";
import { Colors } from "../../../constants/Colors";
import CustomBidModal from "./CustomBidModal";
import { Product } from "../../types/product.interface";
import { avater } from "../../bloomzon-reels/screens/BloomzonReels";
import { bloomzonlive_api } from "../../../configs/api";

const BidShowBottomInfo:React.FC<{ bidShow: BidShow ,auctionEnded:boolean,currentProduct:Product,productIdDetails:bidShowProducts,onSendComment:(text:string)=>void}> = ({ bidShow,auctionEnded,currentProduct ,productIdDetails,onSendComment}) => {
  const [canPlaceABid,setCanPlaceABid]=useState<boolean>(true);
  const [myBid,setMyBids]=useState<bidshow_live_orders[]>();
  const [biding,setBiding]=useState<boolean>(false);
  const {user,token}=useUser();
  
const [init,setInit]=useState<boolean>(false);
  useEffect(()=>{
  if(!init){
setCanPlaceABid(auctionEnded===false)// && (new Date(bidShow.endDate)>new Date()) && (new Date(bidShow.startDate)<=new Date()))
setInit(true) 
} },[auctionEnded,bidShow]);


  const [showChecked,setShowChecked]=useState<boolean>(false);

const [loading,setLoading]=useState<boolean>(false);
const [isCustom,setIsCustom]=useState<boolean>(false);
  const fetchMyBid=async ()=>{
    try{
      // setLoading(true);
    const res=await bloomzonlive_api.get(`/bidshow/live-orders/user/${user?.id}/showId/${bidShow?.id}`);
if(Array.isArray(res.data.data) && res.data.data.length>0){
  setMyBids(res.data.data);
}
    }
    catch(err:any){
console.log(err);
    }
    finally{
setLoading(false);
    }
  }

  useEffect(()=>{
fetchMyBid();
  },[]);
  const placeABid=async (price?:number)=>{
    if(!canPlaceABid)return Alert.alert("Can't place bid at the moment","You can no longer place a bid on this auction as it has ended or haven't started.");
try{
setBiding(true);
console.log("placing a bid",user?.name)
const data:bidshow_live_orders|any={
    userId:user?.id.toString()||"",
    userPics:user?.avatar||avater,
    username:user?.name||"Unknown",
    bidApproved:false,
    bidApprovedAt:new Date().toISOString(),
    bidDeclined:false,
    bidDeclinedAt:new Date().toISOString(),
    bidShowId:bidShow?.id.toString()||"",
    bidPrice:price||(parse(bidShow?.productsIds||"[]").find((e:any)=>currentProduct.id==e.productId) as bidShowProducts).listingDiscount,
    productImage:(currentProduct.images as any).split(",")?.[0],
    productPrice:currentProduct?.price||0,
    productName:currentProduct?.title,
    productId:currentProduct?.id.toString()||"",
    status:"pending"
   
}
// console.log(data);

const res=await bloomzonlive_api.post("/bidshow/live-orders/",{
  ...data
},{
  headers:{
    "Authorization":"Bearer "+token
  }
});
if(res.status===200 || res.status===201){
const result=res.data
  setShowChecked(true);
  onSendComment(data.username+" placed a bid of "+formatToDollars(data.bidPrice));

  setTimeout(()=>{
    setShowChecked(false);
    setMyBids(prev=>[...(prev||[]),result.uploaded]);
  },10000);
}
else{
console.error("something went wrong",res.data);
Alert.alert("Error",getErrorMessage(res));
}
}
catch(err:any){
  Alert.alert("Error",getErrorMessage(err))
}
finally{
  setBiding(false)
}
  }
  const [showCustomBid,setShowCustomBid]=useState(false);
  const customBid=()=>{
try{
    setShowCustomBid(true);
}
catch(err:any){

}
finally{

}
  }
  return (<>
    <View
      style={{
        backgroundColor: "rgba(0, 0, 0, 0)",
        borderRadius: 10,
        padding: 10,
        marginTop: 10,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Image
          source={{ uri: (currentProduct?.images as any).split(",")?.[0] }}
          style={{ width: 50, height: 50, borderRadius: 6,backgroundColor:"#cdcacaff"}}
        />
        <View style={{ marginLeft: 10 }}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            {currentProduct?.title}
          </Text>
          <Text style={{ color: "#ccc" }}>Size: {bidShow.size}</Text>
          <Text style={{ color: "#ccc" }}>
            {formatToDollars(productIdDetails?.listingDiscount||bidShow.discountedPrice)} <Text style={{ color: "#999" }}>Shipping & Tax</Text>
          </Text>
        </View>
      </View>
      <View style={{height:15}}/>
      {showChecked ? <TouchableOpacity style={[styles.button,{
   backgroundColor:showChecked ? "rgba(247, 253, 247, 1)":Colors.primary,
   borderColor:showChecked ? "rgba(97, 234, 97, 0.8)":Colors.primary,
}]}>
        <Text style={{ color: "rgba(19, 120, 19, 0.8)", textAlign: "center",fontSize:20 }}>
          Bid placed successfully
        </Text>
      </TouchableOpacity>:canPlaceABid ? <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
<TouchableOpacity onPress={()=>customBid()} style={styles.button2}>
        <Text style={{ color: "#fff", textAlign: "center",fontSize:20 }}>
          {isCustom  && biding ? <Text
          style={{ color: "#fff", textAlign: "center",fontSize:20 }}
          >Bidding...<ActivityIndicator size={"small"} color={"#fff"}/></Text>:"Custom Bid"}
        </Text>
      </TouchableOpacity>


<TouchableOpacity onPress={()=>{
  setIsCustom(false);
  placeABid();
}} style={[styles.button2,{
   backgroundColor:showChecked ? "rgba(247, 253, 247, 1)":Colors.primary,
   borderColor:showChecked ? "rgba(97, 234, 97, 0.8)":Colors.primary,
}]}>
        {loading  ? <Text style={{ color: "#fff", textAlign: "center",fontSize:20 }}>Loading...</Text>:showChecked ? <Text style={{color:"rgba(97, 234, 97, 0.8)",textAlign:"center"}}>Success</Text>:(biding && !isCustom)? <Text style={{ color: "#fff", textAlign: "center",fontSize:20,
         
        }}>Bidding...<ActivityIndicator size={"small"} color={"#fff"}/></Text>:<Text style={{ color: "#fff", textAlign: "center",fontSize:20,
         
        }}>
          Bid <Text style={{fontSize:16}}>{formatToDollars(productIdDetails?.listingDiscount||0)}</Text>
        </Text>}
      </TouchableOpacity>

      </View>:<TouchableOpacity style={styles.button}>
        <Text style={{ color: "#fff", textAlign: "center",fontSize:20 }}>
          Auction Has Ended
        </Text>
      </TouchableOpacity>}

    </View>
    <CustomBidModal
      BidShow={bidShow}
      productDetails={productIdDetails}
      open={showCustomBid}
      onClose={() => setShowCustomBid(false)}
      onFinished={async (price) => {
        setIsCustom(true);
       placeABid(price).then(()=>{
setShowCustomBid(false);

       })
      }}
    
    />
    </>
  );
};

const styles=StyleSheet.create({
  button:{
    borderColor:"#fff",
    borderWidth:3,
    borderRadius:6,
    padding:10
  },
    button2:{
    borderColor:"#dac9c9ff",
    borderWidth:3,
    borderRadius:6,
    padding:10,
    width:"48%"
  }
})

export default BidShowBottomInfo;
