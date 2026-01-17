import { View, Text, ActivityIndicator, StatusBar, FlatList } from 'react-native'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import useNavHeight from '../../../hooks/useNavHeight'
import Header from '../../bloomzon-trueview/components/Header';
import { GENERAL } from '../../bloomzon-trueview/constant/colors';
import { height, screenPadding } from '../../../glob/style';
import NewListings from '../components/NewListing';
import JustPickedForYou from '../components/JustPickedUpForYou';
import { bidShows } from '../assets/demo-data';
import { BidShow } from '../types/types';
import { getErrorMessage } from '../../../logics/date';
import { bloomzonlive_api } from '../../../configs/api';
import { Colors } from '../../../constants/Colors';
import { useFocusEffect } from 'expo-router';
import SearchInputDefault from 'bloomzonlive/app_modules/blozomSearch/CountryProductsView/SearchInput/searchInputDefault';
import PostFeeds from 'bloomzonlive/app_modules/Posts/screens/PostFeeds';
const BidShowHome:React.FC = () => {
    const h=useNavHeight();
    const [bidShows,setBidShows]=useState<BidShow[]>([]);
    const [loading,setLoading]=useState<boolean>(false);
    const [error,setError]=useState<string>("");

    const fetchBidShows=useCallback(async(noLoading?:boolean)=>{
      try{
      if(!noLoading)  setLoading(true);
        setError("");
const res=await bloomzonlive_api.get("/bidshow/");
if(Array.isArray(res.data?.data))setBidShows(res.data.data);
else{
  setError(getErrorMessage(res.data));
}
      }
      catch(err:any){
        setError(getErrorMessage(err));
      }
      finally{
        setLoading(false);
      }
    },[]);

    useEffect(()=>{
fetchBidShows();
    },[]);
useFocusEffect(useCallback(()=>{
  let noLoading=true
!loading && fetchBidShows(noLoading)

},[]));
    const newListing=useMemo(()=>{
      return bidShows.sort((a:BidShow,b:BidShow)=>new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());//slice top 10
    },[bidShows]);

    const justPicked=useMemo(()=>{
 return bidShows.sort((a:BidShow,b:BidShow)=>new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());//slice top 10-40
    },[bidShows]);

  return (<>

    <View style={{flex:1,backgroundColor:GENERAL}}>
      <StatusBar backgroundColor={GENERAL} barStyle="light-content" />
      <View style={{height:h}}/>
        <View style={{padding:10}}>
        <SearchInputDefault allowBack/>
</View>
        <FlatList data={[{}]}
        showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          scrollEnabled={true}
        
        style={{flex:1}} keyExtractor={(item,index)=>index.toString()} renderItem={()=>{
         return <>
  

        <View style={{flex:1,backgroundColor:Colors.white,paddingVertical:screenPadding}}>
{loading ? <View style={{flex:1,height:height*0.9,display:"flex",alignItems:"center",justifyContent:"center"}}>

<ActivityIndicator size={30}/>

</View>:<><NewListings onRefresh={()=>{
  fetchBidShows();
}} error={error}data={newListing} />
      {justPicked.length > 0 && <JustPickedForYou data={[...bidShows]} />}


</>       }<View style={{height:30}}/>
{<PostFeeds/>}

        </View>

    </>
        }}/>
    </View>
</>
  )
}

export default BidShowHome