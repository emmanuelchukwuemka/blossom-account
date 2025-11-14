import React, { useCallback, useEffect, useState } from 'react'
import { Alert, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { Colors } from '../../../constants/Colors'
import FilterCategoryList from '../../bloomzontalent/store/filters/filterCategoryList'
import globStyle, { height, screenPadding } from '../../../glob/style'
import RegistryMenu from '../Create-Registry/menu'
import { useDispatch, useSelector } from 'react-redux'
import { blozomRegistryState, setCurrentStepIndex } from '../../../redux/slices/giftRegistrySlice'
import { setBottomSheet, setBottomSheetComponent } from '../../../redux/slices/blozomSearchSlice'
import TopPresenterAbleToChangeBackground from '../Create-Registry/topPresenterAbleToChangeBackground'
import { BR } from '../../../utils/height'
import RegistrySwipableHeadingTaps from "../Create-Registry/steps/swipableHeader"
import SheetIos from '../../blozomSearch/CountryProductsView/SheetIos'
import useUser from '../../blozomSearch/Hooks/useUser'
import RegistrySwipableHeadingTapsIos from '../Create-Registry/steps/swipableHeaderIos'
import { router, useFocusEffect } from 'expo-router'
const CollectStepsData = () => {
    const {currentRegistryCategory,currentStepIndex}=useSelector((root:{blozomRegistry:blozomRegistryState})=>root.blozomRegistry);
const {user,loading}=useUser();
    // console.log(currentRegistryCategory);
const dispatch=useDispatch()
    useEffect(() => {
        if(!currentRegistryCategory){
           //change 
        }
    
        return () => {
            
        };
    }, []);
    useFocusEffect(useCallback(()=>{
        if(!user?.name && !loading){
            console.log(user?.name);
Alert.alert("Please Login","You most login to access this feature", [
            {
              text: "Noted",
              onPress: () => router.back(),
              isPreferred: true,
            }
        ])
        }
   if(!currentRegistryCategory?.image){
    setBottomSheet(true);
    setBottomSheetComponent("registry-categories-selector");
   }
   else{
    console.log("should open category selector",currentRegistryCategory);
   }
return (()=>{
    console.log("user left creation screen")
})
    },[currentRegistryCategory,user]))


  return (<>
    <View style={{backgroundColor:Colors.white}}>
<View style={[globStyle.flexItem,globStyle.flexBetween,{
    padding:screenPadding
}]}>
    <Text style={{fontWeight:"800",color:Colors.color2}}>Registry & Gifting</Text>
   <RegistryMenu/>
</View>
<ScrollView keyboardShouldPersistTaps='handled'>
<TopPresenterAbleToChangeBackground showReselect showCamera/>
{/* <BR height={5}/> */}

<Text style={{padding:10,textAlign:"center"}}>Step {currentStepIndex} of 4</Text>
<View style={{height:700}}>
{Platform.OS==="ios" ? <RegistrySwipableHeadingTapsIos/>:<RegistrySwipableHeadingTaps/>}

</View>
<BR height={100}/>

</ScrollView>

    </View>
    {Platform.OS==="ios" && <SheetIos/>}
    </>
  )
}

export default CollectStepsData
