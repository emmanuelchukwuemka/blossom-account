import { View, Text, StatusBar, StyleSheet, FlatList, ActivityIndicator, Button } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import HeaderBar from '../components/headerBar'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BloomzonReelComponent, { ReelsBg, } from './BloomzonReels';
import { Colors } from '../../../constants/Colors';
import globStyle, { height } from '../../../glob/style';
import { useCatchFilesToLocal } from '../hooks/catchFilesLocally';
import { BloomzonReels } from '../types/reels.types';
import { bloomzonlive_api } from '../../../configs/api';
import { getErrorMessage, parse } from '../../../logics/date';
import { bloomzonSellerAppApi, bloomzonSellerAppServerUrl } from '../../../configs/sellerAppApi';
import MyButton from 'bloomzonlive/utils/button';
// import { useVideoPreloader } from '../hooks/useVideoPreloader';
// import { useCatchFilesToLocal } from '../hooks/catchFilesLocally';


const ReelsScrollable = () => {
const [loading,setLoading]=useState<boolean>(true);
const [reels,setReels]=useState<BloomzonReels[]>([])
    const insets = useSafeAreaInsets();
    
    const statusBarHeight=insets.top
    const viewabilityConfig = {
  viewAreaCoveragePercentThreshold: 80, // percentage of item visible on screen before it is considered "viewable"
};
// const {localUris,ready,setReels:setReelsForCatching,clearAll}=useCatchFilesToLocal();

const [activeIndex,setActiveIndex]=useState<number>();

const onViewableItemsChanged = useRef(({ viewableItems }:any) => {
  if (viewableItems && viewableItems.length > 0) {
    const currentIndex = viewableItems[0].index;
    // console.log("Currently visible item: ", currentIndex);
    setActiveIndex(currentIndex);
    // you can store it in state and pass it as prop to your Reel component
  }
}).current;
//task fetch reels from db

let [error,setError]=useState<string>("");
const fetchReels=async()=>{
  try{
    setError("");
setLoading(true);
const res=await bloomzonSellerAppApi.get("/api/v1/reels/get-all-reels/");
setReels(res.data.data.map((reel:any)=>{
  return {
    ...reel,
    moreOptions:parse(reel.moreOptions)
  }
}));
setError("");
//  console.log("data fetched successfully..",res.data.length)
  }
  catch(err:any){
    setError(getErrorMessage(err));
  }
  finally{
setLoading(false);
  }
}

useEffect(()=>{
  fetchReels();
},[])



  return (
    
      <View style={{flex:1}}>

<StatusBar translucent={false}
 backgroundColor={'#000000'} barStyle={'light-content'}/>
        <View style={styles.container}>
          
          <View style={{height:statusBarHeight}}/>

            <HeaderBar title="Bloomzon Reels"  />
          {/* <Button title='clear all catched vidoes' onPress={clearAll}></Button> */}
            
{loading ? <View  style={[globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter,{flex:1,backgroundColor:"#131111ff"}]}>
    <ActivityIndicator size={30} color={Colors.white}/>
</View>:error ? 
<View  style={[globStyle.flexItem,globStyle.alignCenter,globStyle.justifyCenter,{flex:1}]}>
  <View>
<Text style={{color:Colors.red||"#d05757ff",fontSize:16,fontStyle:"italic",textAlign:"center",padding:10} as any}>{error}</Text>
<MyButton style={{width:"100%",backgroundColor:"white",borderRadius:30,color:"white"}} onPress={fetchReels}><Text style={{color:Colors.black}}>{"Retry"}</Text></MyButton>
</View>
  </View>:
<View style={{ flex: 1,backgroundColor:Colors.white }}>
  <FlatList
    data={reels}
    keyExtractor={(_, index) => index.toString()}
    renderItem={({ item, index }) => (
      <BloomzonReelComponent  item={item} isActive={index===activeIndex} key={index}/>
    )}
onEndReached={()=>{
    console.log("loading more...")
}}

    pagingEnabled
    snapToAlignment="start"
    snapToInterval={height-statusBarHeight}
    decelerationRate={0.004}
    showsVerticalScrollIndicator={false}

     onViewableItemsChanged={onViewableItemsChanged}
  viewabilityConfig={viewabilityConfig}



  removeClippedSubviews
  windowSize={3}
  maxToRenderPerBatch={2}
  initialNumToRender={1}
  updateCellsBatchingPeriod={50}
  />
</View>}


            </View>
            </View>
        
  )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        backgroundColor:ReelsBg,
        position:'relative'
    },
    
  }
)
export default ReelsScrollable