import React, { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import HeaderBar from "../components/headerBar";
import LiveVideoCard from "../components/LiveVideo";
import ProductInfoCard from "../components/ProductInfoCard";
import { Product } from "../../types/product.interface";
import RecentlyAiredSection from "../components/recentlyAiredSection";
import { ToAiredProduct } from "../types/types";
import { getErrorMessage, parse } from "../../../logics/date";
import { api, bloomzonlive_api } from "../../../configs/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ProductInfoCardSkeleton from "../components/ProductCard.skeleton";
import { AxiosResponse } from "axios";
import Skeleton from "../../../utils/skeleton";
import CommentModal from "../components/CommentModal";
import SearchScreen from "./SearchScreen";
import SlidingProductCards from "../components/SlidingProductCard";
import useNavHeight from "../../../hooks/useNavHeight";
import { Colors } from "../../../constants/Colors";

const BloomzonTVScreen: React.FC = () => {
    const [airingSession, setAiringSession] = useState<ToAiredProduct>();
    const [airingProduct,setAiringProduct] = useState<Product>();
    const [selectedProduct,setSelectedProduct] = useState<number|undefined>(0);// default to first product
    const [product,setProduct]=useState<Product>();
    const [loadingProduct,setLoadingProduct]=useState<boolean>(true)
    const [error,setError]=useState<string>("");
    const [showCommentModal,setShowCommentModal]=useState<boolean>(false);
    const [tab,setTab] = useState<'live1' | 'live2'>("live1")
    const [showSearch,setShowSearch]=useState<boolean>(false)

    const fetchAiringSession=async (passed?:boolean)=>{
        // Fetch airing session data
        setSelectedProduct(undefined);
        setLoadingProduct(true);
        try{
const req_token=await AsyncStorage.getItem('token');
const response = await bloomzonlive_api.get("/tv/current-airing-session"+(passed ? "?passed=true":""),{
    headers:{
        Authorization:"Bearer "+req_token
    }
})
   setAiringSession(Array.isArray(response.data.data) ? response.data.data[0] : response.data.data);

        }
        catch(error){
            console.log("fetching error,....",error);
setError(getErrorMessage(error));
        }
    }

    const [products,setProducts]=useState<Product[]>([])
    const fetchSessionProducts=async ()=>{
try{
    setLoadingProduct(true)
const req_token=await AsyncStorage.getItem('token');
    console.log("loading products with ids...",airingSession?.productIds)
const response = await bloomzonlive_api.get("/product-ids/"+JSON.stringify(airingSession?.productIds),{
    headers:{
        Authorization:"Bearer "+req_token
    }
  })
 setProducts(response.data.data)
}
catch(err:any){
  console.error(err);
  console.log(getErrorMessage(err));
setError(getErrorMessage(err));
}
finally{
    setLoadingProduct(false);
}
    }



useEffect(()=>{
if(airingSession)fetchSessionProducts();
},[airingSession]);


const [passedAiring,setPassedAiring]=useState<ToAiredProduct[]>([]);
const [passedAirinError,setPassedAirinError]=useState<string>("");
const [loadingPassedAiring,setLoadingPassedAiring]=useState<boolean>(true);

const fetchPassedAirings=async ()=>{
  try{
    setLoadingPassedAiring(true);
const req_token=await AsyncStorage.getItem('token');

    const res:AxiosResponse<any>=await bloomzonlive_api.get("/tv/recent-airing-sessions/",{
      headers:{
        Authorization: `Bearer ${req_token}`,
      }
    });
    if(res.data.data) setPassedAiring(res.data.data);
  }
  catch(err:any){
    console.log("error fetching passed airings..",err);
    setPassedAirinError(getErrorMessage(err));
  }
  finally{
    setLoadingPassedAiring(false);
  }
}

useEffect(()=>{
  if(tab=="live1"){
console.log("load content normal...")
    fetchAiringSession();

  }
  else{
    console.log("load deferent content")
    fetchAiringSession(true);

  }
    fetchPassedAirings();
},[tab]);
const nav=useNavHeight();
//undone-task:  show all the products randomly total airing minutes / products show earch at the right time both seller and admin
  return (<>
    <View style={styles.container}>
      <View style={{height:nav,backgroundColor:Colors.color}}/>
      <HeaderBar title="Bloomzon TV" onSearchTab={()=>setShowSearch(true)} />
      <ScrollView contentContainerStyle={styles.scrollContent}>


        {(loadingPassedAiring) ? <Skeleton
        width={"100%"}
        height={200}
        />: <LiveVideoCard onCommentIconClick={() => setShowCommentModal(true)} UID={Number(airingSession?.channelId)} CHANNEL_NAME={airingSession?.channelName||""}
        />}

{loadingProduct || !products?  <ProductInfoCardSkeleton /> :        <SlidingProductCards
tab={tab}
secondsToSlide={Number(parseInt((airingSession?.duration  ? airingSession.duration : 10).toString())/products.length)}
setTab={setTab}
          products={products}
        />}

        <RecentlyAiredSection
        loading={loadingPassedAiring}
          items={passedAiring.map((item,index) => {
            return {
              id:index.toString(),
              image:{uri:item.productImage||""},
            };
          })}
        />
      </ScrollView>
    </View>
    {airingSession && <CommentModal showModal={showCommentModal} setShowModal={setShowCommentModal} session={airingSession} />}
    <SearchScreen onSelectedSession={(props)=>{
      console.log("selectd",props);
    }} open={showSearch} onClose={() => {
      console.log("close fired")
      setShowSearch(false);
    }}/>
    </>
  )
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9F9F9" },
  scrollContent: { paddingBottom: 20 },
});
export default BloomzonTVScreen;